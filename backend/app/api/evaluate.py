from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from datetime import datetime

from app.database.database import get_db
from app.models.flag import Flag
from app.models.evaluation_analytics import EvaluationAnalytics
from app.models.evaluation_request import EvaluationRequest
from app.models.user_targeting import UserTargeting
from app.models.environment_override import EnvironmentOverride
from app.models.environment import Environment
from app.models.targeting_rule import TargetingRule

router = APIRouter(
    prefix="/evaluate",
    tags=["Evaluate"]
)


@router.post("/{flag_id}/evaluate")
def evaluate_flag(
    flag_id: int,
    request: EvaluationRequest,
    db: Session = Depends(get_db)
):

    # 1. Get Feature Flag
    flag = (
        db.query(Flag)
        .filter(Flag.id == flag_id)
        .first()
    )

    if not flag:
        return {
            "flag_id": flag_id,
            "user_id": request.user_id,
            "environment": request.environment,
            "enabled": False,
            "reason": "Feature flag not found"
        }


    # 2. Find Environment by NAME
    environment = (
    db.query(Environment)
    .filter(
        Environment.slug == request.environment.lower()
    )
    .first()
)

    if not environment:
        return {
            "flag_id": flag_id,
            "user_id": request.user_id,
            "environment": request.environment,
            "enabled": False,
            "reason": "Environment not found"
        }


    # 3. Check Environment Override
    override = (
        db.query(EnvironmentOverride)
        .filter(
            EnvironmentOverride.flag_id == flag_id,
            EnvironmentOverride.environment_id == environment.id
        )
        .first()
    )

    if override:

        save_analytics(db, flag_id)

        return {
            "flag_id": flag_id,
            "user_id": request.user_id,
            "environment": request.environment,
            "enabled": override.enabled,
            "reason": "Environment override applied"
        }


    # 4. Check if Feature Flag is Disabled
    if not flag.enabled:

        save_analytics(db, flag_id)

        return {
            "flag_id": flag_id,
            "user_id": request.user_id,
            "environment": request.environment,
            "enabled": False,
            "reason": "Feature flag is disabled"
        }


    # 5. Check User Whitelist
    whitelist = (
        db.query(UserTargeting)
        .filter(
            UserTargeting.flag_id == flag_id,
            UserTargeting.user_id == str(request.user_id)
        )
        .first()
    )

    if whitelist:

        save_analytics(db, flag_id)

        return {
            "flag_id": flag_id,
            "user_id": request.user_id,
            "environment": request.environment,
            "enabled": True,
            "reason": "User is whitelisted"
        }


    # 6. Check Targeting Rules

    rules = (
        db.query(TargetingRule)
        .filter(
            TargetingRule.flag_id == flag_id,
            TargetingRule.enabled == True
        )
        .order_by(TargetingRule.priority.asc())
        .all()
    )

    for rule in rules:

        if rule.condition == "country":

            if (
                request.country
                and rule.value.lower() == request.country.lower()
            ):

                save_analytics(db, flag_id)

                return {
                    "flag_id": flag_id,
                    "user_id": request.user_id,
                    "environment": request.environment,
                    "enabled": True,
                    "reason": "Targeting rule matched: country"
                }


    # 7. Default OFF

    save_analytics(db, flag_id)

    return {
        "flag_id": flag_id,
        "user_id": request.user_id,
        "environment": request.environment,
        "enabled": False,
        "reason": "No targeting condition matched"
    }


# Analytics Helper
def save_analytics(
    db: Session,
    flag_id: int
):

    hour_bucket = datetime.now().strftime(
        "%Y-%m-%d %H:00"
    )

    record = (
        db.query(EvaluationAnalytics)
        .filter(
            EvaluationAnalytics.flag_key == str(flag_id),
            EvaluationAnalytics.hour_bucket == hour_bucket
        )
        .first()
    )

    if record:
        record.count += 1

    else:
        record = EvaluationAnalytics(
            flag_key=str(flag_id),
            hour_bucket=hour_bucket,
            count=1
        )

        db.add(record)

    db.commit()