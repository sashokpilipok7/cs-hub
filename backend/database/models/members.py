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
    Column("member_id", ForeignKey("members.id")),
    Column("skill_id", ForeignKey("skills.id")),
)

member_languages_table = Table(
    "member_languages",
    Base.metadata,
    Column("member_id", ForeignKey("members.id")),
    Column("language_id", ForeignKey("languages.id")),
    Column("language_level", Enum(LanguageLevelEnum)),
)

member_projects_table = Table(
    "member_projects",
    Base.metadata,
    Column("member_id", ForeignKey("members.id")),
    Column("project_id", ForeignKey("projects.id")),
)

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
    publications: Mapped["MemberPublicationModel"] = relationship("MemberPublicationModel", back_populates="members")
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
