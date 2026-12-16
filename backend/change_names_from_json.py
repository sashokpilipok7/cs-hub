import json
import re
from datetime import date, datetime
from pathlib import Path
from sqlalchemy import func, select, insert
from sqlalchemy.orm import Session

from database import sync_postgresql_engine
from database.models import MemberModel


# --- MAIN IMPORT ---

def update_members(json_path: str = "member_wp.json") -> None:
    data = json.loads(Path(json_path).read_text(encoding="utf-8"))

    with Session(sync_postgresql_engine) as session:
        for item in data:
            full_name = item["title"]["rendered"].strip()
            first_name = full_name.split(" ")[1]
            last_name = full_name.split(" ")[0]

            member = session.scalar(
                select(MemberModel).where(MemberModel.full_name == full_name)
            )
            if member and not member.first_name:
                print(f"[SKIP] Member already exists: {full_name} (id={member.id})")
                member.first_name = first_name
                member.last_name = last_name
                session.commit()


    print("Name changes completed successfully.")


if __name__ == "__main__":
    update_members()