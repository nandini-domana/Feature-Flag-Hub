from sqlalchemy import Column, Integer, String, DateTime
from sqlalchemy.sql import func
from app.database.database import Base

class AuditLog(Base):
    __tablename__ = "audit_logs"

    id = Column(Integer, primary_key=True, index=True)
    action = Column(String(100))
    entity = Column(String(100))
    description = Column(String(255))
    created_at = Column(DateTime(timezone=True), server_default=func.now())