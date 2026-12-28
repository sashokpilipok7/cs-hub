from datetime import date
from typing import Optional, Annotated

from pydantic import BaseModel, ConfigDict, Field, AfterValidator

class MemberBase(BaseModel):
    first_name: str
    last_name: str
    middle_name: str
    email: str
    role_id: int
    status_id: int


class MemberCreate(MemberBase):
    first_name: str = Field(max_length=255)
    last_name: str = Field(max_length=255)
    middle_name: Optional[str] = None
    role_id: Optional[int] = None
    status_id: Optional[int] = None

