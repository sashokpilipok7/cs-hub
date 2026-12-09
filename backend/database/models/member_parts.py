import enum
from database import Base
from datetime import datetime, date, timedelta, timezone

from sqlalchemy import (
    ForeignKey,
    String,
    Boolean,
    DateTime,
    Enum,
    Integer,
    func,
    Text,
    Date,
    UniqueConstraint

)
from sqlalchemy.orm import (
    Mapped,
    mapped_column,
    relationship
)
from typing import List, Optional


class MemberRoleEnum(str, enum.Enum):
    MEMBER = "member"
    MENTOR = "mentor"
    MANAGER = "manager"

class MemberStatusEnum(str, enum.Enum):
    ACTIVE = "active"
    GRADUATE = "graduate"
    INACTIVE = "inactive"


class MemberRoleModel(Base):
    __tablename__ = "member_roles"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    name: Mapped[MemberRoleEnum] = mapped_column(Enum(MemberRoleEnum), nullable=False, unique=True)

    members: Mapped[List["MemberModel"]] = relationship("MemberModel", back_populates="roles")

    def __repr__(self):
        return f"<MemberRoleModel(id={self.id}, name={self.name})>"

class MemberStatusModel(Base):
    __tablename__ = "member_statuses"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    name: Mapped[MemberStatusEnum] = mapped_column(Enum(MemberStatusEnum), nullable=False, unique=True)

    members: Mapped[List["MemberModel"]] = relationship("MemberModel", back_populates="statuses")

    def __repr__(self):
        return f"<MemberStatusModel(id={self.id}, name={self.name})>"

class MemberPublicationModel(Base):
    __tablename__ = "member_publications"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    title: Mapped[str] = mapped_column(String(255), nullable=False)
    url: Mapped[str] = mapped_column(String(500), nullable=False)

    member_id: Mapped[int] = mapped_column(ForeignKey("members.id", ondelete="CASCADE"), nullable=False)
    member: Mapped["MemberModel"] = relationship("MemberModel", back_populates="publications")

    __table_args__ = (
        UniqueConstraint("member_id", "url", name="uniq_member_publications_member_id_url"),
    )
