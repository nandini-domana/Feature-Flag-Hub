from sqlalchemy import Column, Integer, String, Boolean, ForeignKey
from app.database.database import Base


class FeatureFlag(Base):
    __tablename__ = "feature_flags"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    key = Column(String(100), unique=True, nullable=False)
    description = Column(String(500))
    enabled = Column(Boolean, default=False)

    environment_id = Column(
        Integer,
        ForeignKey("environments.id")
    )