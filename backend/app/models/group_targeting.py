from sqlalchemy import Column, Integer, String, ForeignKey
from app.database.database import Base


class GroupTargeting(Base):
    __tablename__ = "group_targeting"

    id = Column(Integer, primary_key=True, index=True)
    flag_id = Column(Integer, ForeignKey("feature_flags.id"))
    group_name = Column(String(100), nullable=False)