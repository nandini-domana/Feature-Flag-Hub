from sqlalchemy import Column, Integer, String, Boolean, ForeignKey
from app.database.database import Base


class TargetingRule(Base):
    __tablename__ = "targeting_rules"

    id = Column(Integer, primary_key=True, index=True)

    flag_id = Column(
        Integer,
        ForeignKey("flags.id"),
        nullable=False
    )

    condition = Column(String(100), nullable=False)

    value = Column(String(255), nullable=False)

    enabled = Column(Boolean, default=True)

    priority = Column(Integer, default=1)