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
    relationship,
    validates
)
from typing import List, Optional

class SkillEnum(str, enum.Enum):
    HARD = "hard"
    SOFT = "soft"


class SkillModel(Base):
    __tablename__ = "skills"
    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    name: Mapped[str] = mapped_column(String(100), nullable=False)
    category: Mapped[SkillEnum] = mapped_column(Enum(SkillEnum), nullable=False)

    __table_args__ = (
        UniqueConstraint("category", "name", name="uniq_category_name"),
    )