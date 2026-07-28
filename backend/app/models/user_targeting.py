from sqlalchemy import Column, Integer, String, ForeignKey
from app.database.database import Base

class UserTargeting(Base):
    __tablename__ = "user_targeting"

    id = Column(Integer, primary_key=True, index=True)
    flag_id = Column(Integer, ForeignKey("feature_flags.id"))
    user_id = Column(String(100), nullable=False)