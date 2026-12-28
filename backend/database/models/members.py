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
    UniqueConstraint,
    Table,
    Column,
)
from sqlalchemy.orm import (
    Mapped,
    mapped_column,
    relationship,
    validates
)

from database import Base

from .projects import SkillModel, LanguageLevelEnum, LanguageModel, ProjectModel
from .member_parts import MemberRoleModel, MemberStatusModel, MemberPublicationModel

member_skills_table = Table(
    "member_skills",
    Base.metadata,
    Column("member_id", ForeignKey("members.id"), primary_key=True),
    Column("skill_id", ForeignKey("skills.id"), primary_key=True),
)

member_languages_table = Table(
    "member_languages",
    Base.metadata,
    Column("member_id", ForeignKey("members.id"), primary_key=True),
    Column("language_id", ForeignKey("languages.id"), primary_key=True),
    Column("language_level", Enum(LanguageLevelEnum), nullable=False),
)

member_projects_table = Table(
    "member_projects",
    Base.metadata,
    Column("member_id", ForeignKey("members.id"), primary_key=True),
    Column("project_id", ForeignKey("projects.id"), primary_key=True),
)

class MemberModel(Base):
    __tablename__ = "members"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    first_name: Mapped[str] = mapped_column(String(100), nullable=False)
    last_name: Mapped[str] = mapped_column(String(100), nullable=False)
    middle_name:Mapped[str] = mapped_column(String(100), nullable=True)

    email: Mapped[str] = mapped_column(String(255), unique=True)
    birth_date: Mapped[Optional[date]] = mapped_column(Date, nullable=True)
    join_date: Mapped[datetime] = mapped_column(
        Date(), nullable=True
    )
    cover_image_url: Mapped[str] = mapped_column(String(500), nullable=True)

    role_id: Mapped[int] = mapped_column(ForeignKey("member_roles.id", ondelete="CASCADE"), nullable=False)
    roles: Mapped["MemberRoleModel"] = relationship("MemberRoleModel", back_populates="members")
    status_id: Mapped[int] = mapped_column(ForeignKey("member_statuses.id", ondelete="CASCADE"), nullable=False)
    statuses: Mapped["MemberStatusModel"] = relationship("MemberStatusModel", back_populates="members")
    club_id: Mapped[Optional[int]] = mapped_column(
        ForeignKey("clubs.id", ondelete="SET NULL", name="fk_members_club_id_clubs", use_alter=True),
        nullable=True,
    )
    club: Mapped[Optional["ClubModel"]] = relationship(
        "ClubModel", back_populates="members", foreign_keys=[club_id]
    )
    publications: Mapped["MemberPublicationModel"] = relationship("MemberPublicationModel", back_populates="member", passive_deletes=True)
    skills: Mapped[List["SkillModel"]] = relationship(secondary=member_skills_table)
    languages: Mapped[List["LanguageModel"]] = relationship(secondary=member_languages_table)
    projects: Mapped[List["ProjectModel"]] = relationship(secondary=member_projects_table)


    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), nullable=False
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), onupdate=func.now(), nullable=False
    )

    def __repr__(self):
        return f"<MemberModel(id={self.id}, email={self.email})>"
