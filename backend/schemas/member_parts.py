from pydantic import BaseModel, ConfigDict

from database.models import MemberRoleEnum, MemberStatusEnum


class MemberRoleOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    name: MemberRoleEnum


class MemberStatusOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    name: MemberStatusEnum


class MemberPublicationOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    title: str
    url: str
    member_id: int
