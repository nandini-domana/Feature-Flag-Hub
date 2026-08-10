from sqlalchemy import Column, Integer, String, Boolean, DateTime
from datetime import datetime

from app.database.database import Base


class CleanupCandidate(Base):
    __tablename__ = "cleanup_candidates"

    id = Column(Integer, primary_key=True, index=True)

    flag_key = Column(String, nullable=False)

    status_type = Column(String, nullable=False)
    # ROLLED_OUT or DISABLED

    days_in_state = Column(Integer, default=0)

    environment = Column(String, default="All")

    reviewed = Column(Boolean, default=False)

    reviewed_by = Column(String, nullable=True)

    state_since = Column(DateTime, default=datetime.utcnow)

    last_evaluated = Column(DateTime, default=datetime.utcnow)