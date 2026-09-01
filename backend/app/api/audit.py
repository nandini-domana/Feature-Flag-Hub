from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
import json

from app.database.database import get_db
from app.models.audit_log import AuditLog

router = APIRouter(
    prefix="/audit",
    tags=["Audit Logs"]
)


def add_audit_log(
    db: Session,
    actor: str,
    action_type: str,
    flag_key: str,
    environment: str,
    before: dict,
    after: dict
):
    log = AuditLog(
        actor=actor,
        action_type=action_type,
        flag_key=flag_key,
        environment=environment,
        before=json.dumps(before),
        after=json.dumps(after)
    )

    db.add(log)
    db.commit()


@router.get(
    "/",
   summary="Get Audit Logs",
    description="Returns all audit logs ordered by the latest activity."
)
def get_logs(db: Session = Depends(get_db)):
    return db.query(AuditLog).order_by(AuditLog.id.desc()).all()


@router.delete(
    "/{log_id}",
    summary="Delete Audit Log",
    description="Deletes an audit log by its ID."
)
def delete_log(log_id: int, db: Session = Depends(get_db)):
    log = db.query(AuditLog).filter(AuditLog.id == log_id).first()

    if not log:
        return {"message": "Log not found"}

    db.delete(log)
    db.commit()

    return {"message": "Log deleted successfully"}