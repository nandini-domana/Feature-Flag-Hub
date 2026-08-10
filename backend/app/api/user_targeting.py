from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.models.user_targeting import UserTargeting
from app.models.targeting_rule import TargetingRule


router = APIRouter(
    prefix="/feature-flags",
    tags=["Targeting"]
)


# =========================
# WHITELIST USERS
# =========================

@router.get("/{flag_id}/users")
def get_whitelist_users(
    flag_id: int,
    db: Session = Depends(get_db)
):

    return (
        db.query(UserTargeting)
        .filter(UserTargeting.flag_id == flag_id)
        .all()
    )


@router.post("/{flag_id}/users")
def add_whitelist_user(
    flag_id: int,
    user_id: int,
    db: Session = Depends(get_db)
):

    existing = (
        db.query(UserTargeting)
        .filter(
            UserTargeting.flag_id == flag_id,
            UserTargeting.user_id == str(user_id)
        )
        .first()
    )

    if existing:
        return {
            "message": "User already exists"
        }

    new_user = UserTargeting(
        flag_id=flag_id,
        user_id=str(user_id)
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return {
        "message": "User added",
        "data": new_user
    }


@router.delete("/{flag_id}/users/{user_id}")
def delete_whitelist_user(
    flag_id: int,
    user_id: int,
    db: Session = Depends(get_db)
):

    user = (
        db.query(UserTargeting)
        .filter(
            UserTargeting.flag_id == flag_id,
            UserTargeting.user_id == str(user_id)
        )
        .first()
    )

    if not user:
        return {
            "message": "User not found"
        }

    db.delete(user)
    db.commit()

    return {
        "message": "User removed"
    }


# =========================
# TARGETING RULES
# =========================

@router.get("/{flag_id}/rules")
def get_targeting_rules(
    flag_id: int,
    db: Session = Depends(get_db)
):

    return (
        db.query(TargetingRule)
        .filter(TargetingRule.flag_id == flag_id)
        .order_by(TargetingRule.priority)
        .all()
    )


@router.post("/{flag_id}/rules")
def create_targeting_rule(
    flag_id: int,
    data: dict,
    db: Session = Depends(get_db)
):

    rule = TargetingRule(
        flag_id=flag_id,
        condition=data.get("condition"),
        value=data.get("value"),
        enabled=data.get("enabled", True),
        priority=data.get("priority", 1)
    )

    db.add(rule)
    db.commit()
    db.refresh(rule)

    return {
        "message": "Rule created",
        "flag_id": flag_id,
        "rule": rule
    }


@router.delete("/rules/{rule_id}")
def delete_targeting_rule(
    rule_id: int,
    db: Session = Depends(get_db)
):

    rule = (
        db.query(TargetingRule)
        .filter(TargetingRule.id == rule_id)
        .first()
    )

    if not rule:
        return {
            "message": "Rule not found"
        }

    db.delete(rule)
    db.commit()

    return {
        "message": "Rule deleted"
    }