from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.ext.asyncio import AsyncSession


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
    member = MemberModel(full_name="Sasha Pylypenko", email="sashapylypenko.pov@gmail.com",
                         birth_date="1999-01-01", cover_image_url="https://example.com/cover.jpg", role_id=1)
    db.add(member)
    await db.commit()
    return {"status": "ok"}
