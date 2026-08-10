from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
from datetime import datetime, timedelta
from fastapi import Query

from app.database.database import get_db
from app.models.evaluation_analytics import EvaluationAnalytics

router = APIRouter(
    prefix="/metrics",
    tags=["Evaluation Metrics"]
)


@router.post("/track/{flag_key}")
def track_evaluation(flag_key: str, db: Session = Depends(get_db)):
    hour_bucket = datetime.now().strftime("%Y-%m-%d %H:00")

    record = (
        db.query(EvaluationAnalytics)
        .filter(
            EvaluationAnalytics.flag_key == flag_key,
            EvaluationAnalytics.hour_bucket == hour_bucket
        )
        .first()
    )

    if record:
        record.count += 1
    else:
        record = EvaluationAnalytics(
            flag_key=flag_key,
            hour_bucket=hour_bucket,
            count=1
        )
        db.add(record)

    db.commit()

    return {"message": "Evaluation tracked"}

@router.get("/{flag_key}")
def get_metrics(
    flag_key: str,
    days: int = Query(7),
    db: Session = Depends(get_db)
):
    cutoff = datetime.now() - timedelta(days=days)
    print("Selected Days:", days)

    data = (
        db.query(EvaluationAnalytics)
        .filter(
            EvaluationAnalytics.flag_key == flag_key,
            EvaluationAnalytics.created_at >= cutoff
        )
        .order_by(EvaluationAnalytics.created_at)
        .all()
    )

    total = sum(item.count for item in data)
    enabled = total
    disabled = 0

    previous_cutoff = cutoff - timedelta(days=days)

    previous_data = (
        db.query(EvaluationAnalytics)
        .filter(
            EvaluationAnalytics.flag_key == flag_key,
            EvaluationAnalytics.created_at >= previous_cutoff,
            EvaluationAnalytics.created_at < cutoff
        )
        .all()
    )

    previous_total = sum(item.count for item in previous_data)

    if previous_total == 0:
        growth = 100 if total > 0 else 0
    else:
        growth = round(
            ((total - previous_total) / previous_total) * 100,
            1
        )

    return {
        "total": total,
        "growth": growth,
        "enabled": enabled,
        "disabled": disabled,
        "chart": [
            {
                "hour": item.hour_bucket,
                "count": item.count
            }
            for item in data
        ]
    }