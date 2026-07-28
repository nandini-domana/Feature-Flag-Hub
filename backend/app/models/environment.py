from sqlalchemy import Column, Integer, String, Boolean
from sqlalchemy.orm import relationship

from app.database.database import Base


class Environment(Base):
    __tablename__ = "environments"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), unique=True, nullable=False)
    slug = Column(String(100), unique=True, nullable=False)
    description = Column(String(255))
    color = Column(String(20), default="#3B82F6")
    is_default = Column(Boolean, default=False)

    flags = relationship(
        "Flag",
        back_populates="environment",
        cascade="all, delete"
    )