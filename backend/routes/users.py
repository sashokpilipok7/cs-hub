from datetime import timedelta

from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.concurrency import run_in_threadpool
from sqlalchemy import select
from sqlalchemy.exc import IntegrityError, SQLAlchemyError
from sqlalchemy.ext.asyncio import AsyncSession

from config import BaseAppSettings, get_jwt_auth_manager, get_settings
from database import get_db
from database.models import RefreshTokenModel, UserModel
from schemas.users import (
    UserLoginRequestSchema,
    UserLoginResponseSchema,
    UserRegistrationRequestSchema,
    UserRegistrationResponseSchema,
)
from security.token_manager import JWTAuthManager
from security.utils import generate_secure_token

router = APIRouter(tags=["users"])


@router.post(
    "/register",
    response_model=UserRegistrationResponseSchema,
    summary="User Registration",
    description="Register a new user with an email and password.",
    status_code=status.HTTP_201_CREATED,
)
async def register(
    user_data: UserRegistrationRequestSchema,
    db: AsyncSession = Depends(get_db),
) -> UserRegistrationResponseSchema:
    if await db.scalar(select(UserModel.id).where(UserModel.email == user_data.email)):
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="A user with this email already exists.",
        )

    if user_data.invite_code != 11022001:
        raise HTTPException(status_code=status.HTTP_422_UNPROCESSABLE_ENTITY, detail="Wrong invite code")

    user = await run_in_threadpool(
        UserModel.create,
        first_name=user_data.first_name,
        last_name=user_data.last_name,
        email=user_data.email,
        raw_password=user_data.password,
    )

    try:
        db.add(user)
        await db.commit()
    except IntegrityError as error:
        await db.rollback()
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="A user with this email already exists.",
        ) from error
    except SQLAlchemyError as error:
        await db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="An error occurred during user creation.",
        ) from error

    return UserRegistrationResponseSchema.model_validate(user)


@router.post(
    "/login",
    response_model=UserLoginResponseSchema,
    summary="User Login",
    description="Authenticate a user and return access and refresh tokens.",
    status_code=status.HTTP_201_CREATED,
)
async def login_user(
    login_data: UserLoginRequestSchema,
    db: AsyncSession = Depends(get_db),
    settings: BaseAppSettings = Depends(get_settings),
    jwt_manager: JWTAuthManager = Depends(get_jwt_auth_manager),
) -> UserLoginResponseSchema:
    user = await db.scalar(select(UserModel).where(UserModel.email == login_data.email))

    if not user or not await run_in_threadpool(user.verify_password, login_data.password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password.",
        )

    jwt_refresh_token = jwt_manager.create_refresh_token(
        {"user_id": user.id, "jti": generate_secure_token()},
        expires_delta=timedelta(days=settings.LOGIN_TIME_DAYS),
    )

    try:
        db.add(
            RefreshTokenModel.create(
                user_id=user.id,
                days_valid=settings.LOGIN_TIME_DAYS,
                token=jwt_refresh_token,
            )
        )
        await db.commit()
    except SQLAlchemyError as error:
        print(error, "login error")
        await db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="An error occurred while processing the request.",
        ) from error

    return UserLoginResponseSchema(
        access_token=jwt_manager.create_access_token({"user_id": user.id}),
        refresh_token=jwt_refresh_token,
    )
