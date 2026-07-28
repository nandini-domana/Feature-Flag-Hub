from sqlalchemy import Column, Integer, ForeignKey
from app.database.database import Base

class PercentageRollout(Base):
    __tablename__ = "percentage_rollouts"

    id = Column(Integer, primary_key=True, index=True)
    flag_id = Column(Integer, ForeignKey("feature_flags.id"))
    percentage = Column(Integer, default=0)