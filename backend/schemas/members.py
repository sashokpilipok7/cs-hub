from datetime import date, datetime
from typing import Optional, Annotated

from pydantic import BaseModel, ConfigDict, Field, AfterValidator

from schemas.member_parts import MemberRoleOut, MemberStatusOut


class MemberBase(BaseModel):
    first_name: str
    last_name: str
    middle_name: str
    email: str
    role_id: int
    status_id: int


class MemberCreate(MemberBase):
    model_config = ConfigDict(from_attributes=True)

    first_name: str = Field(min_length=1, max_length=100)
    last_name: str = Field(min_length=1, max_length=100)
    middle_name: Optional[str] = Field(default=None, max_length=100)
    email: str = Field(min_length=1, max_length=255)
    birth_date: Optional[date] = None
    join_date: Optional[date] = None
    cover_image_url: Optional[str] = Field(default=None, max_length=500)
    role_id: Optional[int] = None
    status_id: Optional[int] = None
    club_id: Optional[int] = None


class MemberPublicOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    first_name: str
    last_name: str
    middle_name: Optional[str] = None
    join_date: Optional[date] = None
    cover_image_url: Optional[str] = None
    role_id: int
    status_id: int
    club_id: Optional[int] = None


class MemberAdminOut(MemberPublicOut):
    """Contains personal data: return it only from authenticated admin endpoints."""

    email: str
    birth_date: Optional[date] = None
    created_at: datetime
    updated_at: datetime


class NamedRefOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    name: str


class MemberDetailOut(MemberPublicOut):
    roles: MemberRoleOut
    statuses: MemberStatusOut
    projects: list[NamedRefOut]
    skills: list[NamedRefOut]
    languages: list[NamedRefOut]

