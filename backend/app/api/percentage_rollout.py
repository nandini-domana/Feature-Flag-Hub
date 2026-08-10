from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel, Field

from app.database.database import get_db
from app.models.percentage_rollout import PercentageRollout


router = APIRouter(
    prefix="/percentage-rollout",
    tags=["Percentage Rollout"]
)


class PercentageRolloutRequest(BaseModel):
    flag_id: int
    percentage: int = Field(ge=0, le=100)


@router.get("/{flag_id}")
def get_percentage_rollout(
    flag_id: int,
    db: Session = Depends(get_db)
):
    rollout = (
        db.query(PercentageRollout)
        .filter(PercentageRollout.flag_id == flag_id)
        .first()
    )

    if not rollout:
        return {
            "flag_id": flag_id,
            "percentage": 0
        }

    return {
        "flag_id": flag_id,
        "percentage": rollout.percentage
    }


@router.post("/")
def save_percentage_rollout(
    data: PercentageRolloutRequest,
    db: Session = Depends(get_db)
):
    rollout = (
        db.query(PercentageRollout)
        .filter(PercentageRollout.flag_id == data.flag_id)
        .first()
    )

    if rollout:
        rollout.percentage = data.percentage
    else:
        rollout = PercentageRollout(
            flag_id=data.flag_id,
            percentage=data.percentage
        )

        db.add(rollout)

    db.commit()
    db.refresh(rollout)

    return {
        "message": "Percentage rollout saved successfully",
        "flag_id": data.flag_id,
        "percentage": rollout.percentage
    }