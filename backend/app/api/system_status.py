from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import text

from app.database.database import SessionLocal
from app.models.feature_flag import FeatureFlag
from app.models.environment import Environment
from app.models.user import User
from app.models.audit_log import AuditLog

router = APIRouter(prefix="/system-status", tags=["System Status"])


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.get("")
def get_system_status(db: Session = Depends(get_db)):

    # Check database connection
    try:
        db.execute(text("SELECT 1"))
        database_status = "healthy"
    except Exception:
        database_status = "offline"

    # Real database counts
    try:
        total_flags = db.query(FeatureFlag).count()
    except Exception:
        total_flags = 0

    try:
        enabled_flags = (
            db.query(FeatureFlag)
            .filter(FeatureFlag.enabled == True)
            .count()
        )
    except Exception:
        enabled_flags = 0

    try:
        total_environments = db.query(Environment).count()
    except Exception:
        total_environments = 0

    try:
        total_users = db.query(User).count()
    except Exception:
        total_users = 0

    try:
        total_audit_logs = db.query(AuditLog).count()
    except Exception:
        total_audit_logs = 0

    return {
        "api": "healthy",
        "database": database_status,

        "statistics": {
            "total_flags": total_flags,
            "enabled_flags": enabled_flags,
            "total_environments": total_environments,
            "total_users": total_users,
            "total_audit_logs": total_audit_logs,
        }
    }