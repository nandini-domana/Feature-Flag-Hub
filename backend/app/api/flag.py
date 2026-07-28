from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import or_

from app.database.database import get_db
from app.models.flag import Flag
from app.schemas.flag import FlagCreate, FlagResponse
from app.api.audit import add_audit_log


router = APIRouter(
    prefix="/flags",
    tags=["Flags"]
)


@router.post("/", response_model=FlagResponse)
def create_flag(flag: FlagCreate, db: Session = Depends(get_db)):

    new_flag = Flag(
        name=flag.name,
        key=flag.key,
        description=flag.description,
        type=flag.type,
        enabled=flag.enabled,
        environment_id=flag.environment_id
    )

    db.add(new_flag)
    db.commit()
    db.refresh(new_flag)
    add_audit_log(f"Created Flag: {new_flag.name}")

    return new_flag


@router.get("/", response_model=list[FlagResponse])
def get_flags(db: Session = Depends(get_db)):

    return db.query(Flag).all()

from fastapi import HTTPException
from sqlalchemy.orm import Session
from fastapi import Depends

from app.database.database import get_db


@router.put("/{flag_id}", response_model=FlagResponse)
def update_flag(
    flag_id: int,
    updated_flag: FlagCreate,
    db: Session = Depends(get_db)
):
    flag = db.query(Flag).filter(Flag.id == flag_id).first()

    if not flag:
        raise HTTPException(status_code=404, detail="Flag not found")

    flag.name = updated_flag.name
    flag.key = updated_flag.key
    flag.description = updated_flag.description
    flag.type=updated_flag.type,
    flag.enabled = updated_flag.enabled

    db.commit()
    db.refresh(flag)
    add_audit_log(f"Updated Flag: {flag.name}")


    return flag

@router.delete("/{flag_id}")
def delete_flag(
    flag_id: int,
    db: Session = Depends(get_db)
):
    flag = db.query(Flag).filter(Flag.id == flag_id).first()

    if not flag:
        raise HTTPException(status_code=404, detail="Flag not found")

    db.delete(flag)
    db.commit()
    add_audit_log(f"Deleted Flag: {flag.name}")



    return {
        "message": "Flag deleted successfully"
    }

@router.get("/{flag_id}", response_model=FlagResponse)
def get_flag(
    flag_id: int,
    db: Session = Depends(get_db)
):
    flag = db.query(Flag).filter(Flag.id == flag_id).first()

    if not flag:
        raise HTTPException(status_code=404, detail="Flag not found")

    return flag

@router.patch("/{flag_id}/toggle", response_model=FlagResponse)
def toggle_flag(
    flag_id: int,
    db: Session = Depends(get_db)
):
    flag = db.query(Flag).filter(Flag.id == flag_id).first()

    if not flag:
        raise HTTPException(status_code=404, detail="Flag not found")

    flag.enabled = not flag.enabled

    db.commit()
    db.refresh(flag)

    return flag

@router.get("/search/", response_model=list[FlagResponse])
def search_flags(
    query: str,
    db: Session = Depends(get_db)
):
    flags = db.query(Flag).filter(
        or_(
            Flag.name.ilike(f"%{query}%"),
            Flag.key.ilike(f"%{query}%"),
            Flag.description.ilike(f"%{query}%")
        )
    ).all()

    return flags

@router.get("/environment/{environment_id}", response_model=list[FlagResponse])
def get_flags_by_environment(
    environment_id: int,
    db: Session = Depends(get_db)
):
    flags = db.query(Flag).filter(
        Flag.environment_id == environment_id
    ).all()

    return flags

@router.post("/{flag_id}/clone", response_model=FlagResponse)
def clone_flag(
    flag_id: int,
    db: Session = Depends(get_db)
):
    flag = db.query(Flag).filter(
        Flag.id == flag_id
    ).first()

    if not flag:
        raise HTTPException(
            status_code=404,
            detail="Flag not found"
        )

    cloned_flag = Flag(
        name=f"{flag.name} (Copy)",
        key=f"{flag.key}_copy",
        description=flag.description,
        enabled=flag.enabled,
        environment_id=flag.environment_id
    )

    db.add(cloned_flag)
    db.commit()
    db.refresh(cloned_flag)

    return cloned_flag