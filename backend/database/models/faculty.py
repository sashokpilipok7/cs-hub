from datetime import datetime
from typing import List, Optional

from sqlalchemy import DateTime, ForeignKey, Integer, String, Text, UniqueConstraint, func
from sqlalchemy.orm import Mapped, mapped_column, relationship

from database.models import UserModel
from database import Base

class FacultyModel(Base):
    __tablename__ = "faculties"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    name: Mapped[str] = mapped_column(String(200), unique=True, nullable=False)
    description: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    dean_name: Mapped[Optional[str]] = mapped_column(String(150), nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now(), nullable=True)

    clubs: Mapped[List["ClubModel"]] = relationship("ClubModel", back_populates="faculty", passive_deletes=True)

class ClubModel(Base):
    __tablename__ = "clubs"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    name: Mapped[str] = mapped_column(String(200), unique=True, nullable=False)
    description: Mapped[Optional[str]] = mapped_column(Text, nullable=True)

    faculty_id: Mapped[int] = mapped_column(ForeignKey("faculties.id", ondelete="restrict"), nullable=False)
    lead_member_id: Mapped[Optional[int]] = mapped_column(
        ForeignKey("members.id", ondelete="SET NULL"), nullable=True,
    )
    admin_user_id: Mapped[Optional[int]] = mapped_column(
        ForeignKey("users.id", ondelete="SET NULL"), nullable=True,
    )
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now(), nullable=True)

    faculty: Mapped["FacultyModel"] = relationship("FacultyModel", back_populates="clubs")
    lead_member: Mapped[Optional["MemberModel"]] = relationship("MemberModel", foreign_keys=[lead_member_id])
    admin_user: Mapped["UserModel"] = relationship("UserModel", foreign_keys=[admin_user_id])
    members: Mapped[List["MemberModel"]] = relationship(
        "MemberModel",
        back_populates="club",
        foreign_keys="MemberModel.club_id",
        passive_deletes=True,
    )

