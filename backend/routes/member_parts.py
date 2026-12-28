from fastapi import APIRouter, Depends
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from database import get_db
from database.models import MemberPublicationModel, MemberRoleModel, MemberStatusModel
from schemas.member_parts import MemberPublicationOut, MemberRoleOut, MemberStatusOut

router = APIRouter(tags=["member parts"])


@router.get("/member-roles", response_model=list[MemberRoleOut])
async def get_member_roles(db: AsyncSession = Depends(get_db)):
    roles = await db.scalars(select(MemberRoleModel).order_by(MemberRoleModel.id))
    return roles.all()


@router.get("/member-statuses", response_model=list[MemberStatusOut])
async def get_member_statuses(db: AsyncSession = Depends(get_db)):
    statuses = await db.scalars(
        select(MemberStatusModel).order_by(MemberStatusModel.id)
    )
    return statuses.all()
