import enum
from datetime import datetime, date, timedelta, timezone
from typing import List, Optional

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
    relationship,
    validates
)

from database import Base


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

class MemberModel(Base):
    __tablename__ = "members"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    full_name: Mapped[str] = mapped_column(String(100), nullable=False)
    email: Mapped[str] = mapped_column(String(255), unique=True, nullable=False, index=True)
    birth_date: Mapped[Optional[date]] = mapped_column(Date, nullable=False)
    join_date: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), nullable=False
    )
    cover_image_url: Mapped[str] = mapped_column(String(255), nullable=False)

    role_id: Mapped[int] = mapped_column(ForeignKey("member_roles.id", ondelete="CASCADE"), nullable=False)
    roles: Mapped["MemberRoleModel"] = relationship("MemberRoleModel", back_populates="members")
    status_id: Mapped[int] = mapped_column(ForeignKey("member_statuses.id", ondelete="CASCADE"), nullable=True)
    statuses: Mapped["MemberStatusModel"] = relationship("MemberStatusModel", back_populates="members")

    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), nullable=False
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), onupdate=func.now(), nullable=False
    )

    def __repr__(self):
        return f"<MemberModel(id={self.id}, email={self.email})>"
