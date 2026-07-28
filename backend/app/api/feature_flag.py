from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.models.feature_flag import FeatureFlag
from app.schemas.feature_flag import FeatureFlagCreate, FeatureFlagResponse
from app.api.audit import add_audit_log

router = APIRouter(prefix="/feature-flags", tags=["Feature Flags"])


@router.post("/", response_model=FeatureFlagResponse)
def create_feature_flag(flag: FeatureFlagCreate, db: Session = Depends(get_db)):
    existing = db.query(FeatureFlag).filter(
        (FeatureFlag.name == flag.name) |
        (FeatureFlag.key == flag.key)
    ).first()

    if existing:
        raise HTTPException(status_code=400, detail="Feature flag already exists")

    new_flag = FeatureFlag(
        name=flag.name,
        key=flag.key,
        description=flag.description,
        enabled=flag.enabled,
        environment_id=flag.environment_id
    )

    db.add(new_flag)
    db.commit()
    db.refresh(new_flag)
    add_audit_log(f"Created Feature Flag: {new_flag.name}")

    return new_flag


@router.get("/", response_model=list[FeatureFlagResponse])
def list_feature_flags(db: Session = Depends(get_db)):
    return db.query(FeatureFlag).all()


@router.get("/{flag_id}", response_model=FeatureFlagResponse)
def get_feature_flag(flag_id: int, db: Session = Depends(get_db)):
    flag = db.query(FeatureFlag).filter(FeatureFlag.id == flag_id).first()

    if not flag:
        raise HTTPException(status_code=404, detail="Feature flag not found")

    return flag


@router.put("/{flag_id}", response_model=FeatureFlagResponse)
def update_feature_flag(flag_id: int, updated: FeatureFlagCreate, db: Session = Depends(get_db)):
    flag = db.query(FeatureFlag).filter(FeatureFlag.id == flag_id).first()

    if not flag:
        raise HTTPException(status_code=404, detail="Feature flag not found")

    flag.name = updated.name
    flag.key = updated.key
    flag.description = updated.description

    db.commit()
    db.refresh(flag)
    add_audit_log(f"Updated Feature Flag: {flag.name}")

    return flag



@router.delete("/{flag_id}")
def delete_feature_flag(flag_id: int, db: Session = Depends(get_db)):
    flag = db.query(FeatureFlag).filter(FeatureFlag.id == flag_id).first()

    if not flag:
        raise HTTPException(status_code=404, detail="Feature flag not found")

    db.delete(flag)
    db.commit()
    add_audit_log(f"Deleted Feature Flag: {flag.name}")

    return {"message": "Feature flag deleted successfully"}