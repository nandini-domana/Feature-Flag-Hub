from fastapi import APIRouter
from sqlalchemy.orm import Session
from fastapi import Depends

from app.database.database import get_db
from app.models.environment import Environment
from app.models.user import User

router = APIRouter(prefix="/dashboard", tags=["Dashboard"])


@router.get("/stats")
def dashboard_stats(db: Session = Depends(get_db)):
    return {
        "total_users": db.query(User).count(),
        "total_environments": db.query(Environment).count(),
        "total_flags": 0,
        "enabled_flags": 0
    }