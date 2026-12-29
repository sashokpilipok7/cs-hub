from typing import Annotated

from pydantic import AfterValidator, BaseModel, ConfigDict, EmailStr, Field

from database.models import UserRoleEnum


def validate_password_bytes(value: str) -> str:
    # bcrypt silently ignores everything after the 72nd byte.
    if len(value.encode("utf-8")) > 72:
        raise ValueError("Password must be at most 72 bytes long")
    return value


NormalizedEmail = Annotated[EmailStr, Field(max_length=255), AfterValidator(str.lower)]
NewPassword = Annotated[str, Field(min_length=8), AfterValidator(validate_password_bytes)]


class UserEmailBase(BaseModel):
    email: NormalizedEmail


class UserRegistrationRequestSchema(UserEmailBase):
    first_name: str = Field(min_length=1, max_length=100)
    last_name: str = Field(min_length=1, max_length=100)
    password: NewPassword


class UserRegistrationResponseSchema(BaseModel):
    """Returned from a public endpoint, so it must not contain the email."""

    model_config = ConfigDict(from_attributes=True)

    id: int
    first_name: str
    last_name: str
    role: UserRoleEnum
    is_active: bool


class UserActivationRequestSchema(UserEmailBase):
    token: str


class PasswordResetRequestSchema(UserEmailBase):
    pass


class PasswordResetCompleteRequestSchema(UserEmailBase):
    token: str
    password: NewPassword


class UserLoginRequestSchema(UserEmailBase):
    password: str


class UserLoginResponseSchema(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"


class TokenRefreshRequestSchema(BaseModel):
    refresh_token: str


class TokenRefreshResponseSchema(BaseModel):
    access_token: str
    token_type: str = "bearer"


class MessageResponseSchema(BaseModel):
    message: str
