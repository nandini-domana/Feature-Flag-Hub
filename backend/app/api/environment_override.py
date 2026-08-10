from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.models.environment_override import EnvironmentOverride
from app.models.environment import Environment

router = APIRouter(
    prefix="/environment-overrides",
    tags=["Environment Overrides"]
)


# Get overrides for a flag
@router.get("/{flag_id}")
def get_environment_overrides(
    flag_id: int,
    db: Session = Depends(get_db)
):
    overrides = db.query(EnvironmentOverride).filter(
        EnvironmentOverride.flag_id == flag_id
    ).all()

    result = []

    for override in overrides:

        environment = db.query(Environment).filter(
            Environment.id == override.environment_id
        ).first()

        result.append({
            "id": override.id,
            "environment": environment.name if environment else "Unknown",
            "enabled": override.enabled
        })

    return result


# Create environment override
@router.post("/{flag_id}")
def save_environment_override(
    flag_id: int,
    environment: str,
    enabled: bool,
    db: Session = Depends(get_db)
):

    env = db.query(Environment).filter(
        Environment.slug == environment.lower()
    ).first()

    if not env:
        raise HTTPException(
            status_code=404,
            detail="Environment not found"
        )

    override = EnvironmentOverride(
        flag_id=flag_id,
        environment_id=env.id,
        enabled=enabled
    )

    db.add(override)
    db.commit()
    db.refresh(override)

    return {
        "message": "Override saved successfully",
        "override": {
            "id": override.id,
            "environment": env.name,
            "enabled": override.enabled
        }
    }


# Delete environment override
@router.delete("/{override_id}")
def delete_environment_override(
    override_id: int,
    db: Session = Depends(get_db)
):

    override = db.query(EnvironmentOverride).filter(
        EnvironmentOverride.id == override_id
    ).first()

    if not override:
        raise HTTPException(
            status_code=404,
            detail="Override not found"
        )

    db.delete(override)
    db.commit()

    return {
        "message": "Override deleted successfully"
    }