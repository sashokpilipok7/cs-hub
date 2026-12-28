from fastapi import APIRouter, Depends
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from database import get_db
from database.models import ClubModel, FacultyModel
from schemas.faculty import ClubOut, FacultyOut

router = APIRouter(tags=["faculties"])


@router.get("/faculties", response_model=list[FacultyOut])
async def get_faculties(db: AsyncSession = Depends(get_db)):
    faculties = await db.scalars(select(FacultyModel).order_by(FacultyModel.name))
    return faculties.all()


@router.get("/clubs", response_model=list[ClubOut])
async def get_clubs(db: AsyncSession = Depends(get_db)):
    clubs = await db.scalars(select(ClubModel).order_by(ClubModel.name))
    return clubs.all()
