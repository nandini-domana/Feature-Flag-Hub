from sqlalchemy import Column, Integer, String, DateTime, Text
from sqlalchemy.sql import func
from app.database.database import Base


class AuditLog(Base):
    __tablename__ = "audit_logs"

    id = Column(Integer, primary_key=True, index=True)

    actor = Column(String(100), default="admin")
    action_type = Column(String(50))
    flag_key = Column(String(100))
    environment = Column(String(100))

    before = Column(Text)
    after = Column(Text)

    created_at = Column(DateTime(timezone=True), server_default=func.now())