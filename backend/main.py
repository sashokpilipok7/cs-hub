from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from database import get_db
from database.models import MemberModel

app = FastAPI(
    title="Next.js + FastAPI",
    docs_url="/docs",
    openapi_url="/openapi.json",
    root_path="/api",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
async def health_check(db: AsyncSession = Depends(get_db)):
    return {"status": "ok"}


@app.get("/members")
async def get_members(db: AsyncSession = Depends(get_db)):
    members = await db.scalars(select(MemberModel))
    members = members.all()
    print(members, "members")
    return {"members": members}