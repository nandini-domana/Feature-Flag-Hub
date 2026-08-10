from sqlalchemy import Column, Integer, String, BigInteger, DateTime
from sqlalchemy.sql import func

from app.database.database import Base


class EvaluationAnalytics(Base):
    __tablename__ = "evaluation_analytics"

    id = Column(Integer, primary_key=True, index=True)

    flag_key = Column(String(100), nullable=False)

    hour_bucket = Column(String(50), nullable=False)

    count = Column(BigInteger, default=0)

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )