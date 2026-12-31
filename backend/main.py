from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import defer, joinedload, selectinload

from database import get_db
from database.models import (
    ClubModel,
    MemberModel,
    MemberRoleEnum,
    MemberRoleModel,
    MemberStatusEnum,
    MemberStatusModel,
)
from routes.faculty import router as faculty_router
from routes.member_parts import router as member_parts_router
from routes.users import router as users_router
from schemas.members import MemberCreate, MemberPublicOut, MemberDetailOut
from security.http import get_token, check_is_authorized
from security.token_manager import JWTAuthManager
from config.dependencies import get_jwt_auth_manager, get_settings

app = FastAPI(
    title="Next.js + FastAPI",
    docs_url="/docs",
    openapi_url="/openapi.json",
    root_path="/api",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(faculty_router)
app.include_router(member_parts_router)
app.include_router(users_router)


@app.get("/health")
async def health_check(db: AsyncSession = Depends(get_db)):
    return {"status": "ok"}


async def fetch_members(db: AsyncSession, is_private: bool = False) -> list[MemberModel]:
    if is_private:
        options = (
            joinedload(MemberModel.roles),
            joinedload(MemberModel.statuses),
            selectinload(MemberModel.projects),
            selectinload(MemberModel.skills),
            selectinload(MemberModel.languages),
        )
    else:
        options = (
            defer(MemberModel.email, raiseload=True),
            defer(MemberModel.birth_date, raiseload=True),
        )
    members = await db.scalars(
        select(MemberModel).options(*options).order_by(MemberModel.id)
    )

    return members.all()


@app.get("/members", response_model=list[MemberDetailOut])
async def get_members(db: AsyncSession = Depends(get_db), token: str = Depends(get_token), jwt_manager: JWTAuthManager = Depends(get_jwt_auth_manager)):
    await check_is_authorized(token, jwt_manager, db)
    return await fetch_members(db, is_private=True)


@app.get("/members_public", response_model=list[MemberPublicOut])
async def get_members_public(db: AsyncSession = Depends(get_db)):
    return await fetch_members(db)


@app.post(
    "/members",
    response_model=MemberPublicOut,
    status_code=status.HTTP_201_CREATED,
)
async def create_member(payload: MemberCreate, db: AsyncSession = Depends(get_db), token: str = Depends(get_token), jwt_manager: JWTAuthManager = Depends(get_jwt_auth_manager)):
    await check_is_authorized(token, jwt_manager, db)

    role_id = await db.scalar(
        select(MemberRoleModel.id).where(
            MemberRoleModel.name == MemberRoleEnum.MEMBER
            if payload.role_id is None
            else MemberRoleModel.id == payload.role_id
        )
    )
    if role_id is None:
        raise HTTPException(status.HTTP_400_BAD_REQUEST, "Member role not found")

    status_id = await db.scalar(
        select(MemberStatusModel.id).where(
            MemberStatusModel.name == MemberStatusEnum.ACTIVE
            if payload.status_id is None
            else MemberStatusModel.id == payload.status_id
        )
    )
    if status_id is None:
        raise HTTPException(status.HTTP_400_BAD_REQUEST, "Member status not found")

    if payload.club_id is not None and not await db.scalar(
        select(ClubModel.id).where(ClubModel.id == payload.club_id)
    ):
        raise HTTPException(status.HTTP_400_BAD_REQUEST, "Club not found")

    if await db.scalar(select(MemberModel.id).where(MemberModel.email == payload.email)):
        raise HTTPException(
            status.HTTP_409_CONFLICT, "Member with this email already exists"
        )

    member = MemberModel(
        **payload.model_dump(exclude={"role_id", "status_id"}),
        role_id=role_id,
        status_id=status_id,
    )
    db.add(member)
    try:
        await db.commit()
    except IntegrityError as error:
        await db.rollback()
        raise HTTPException(
            status.HTTP_409_CONFLICT, "Member conflicts with existing data"
        ) from error

    return member
