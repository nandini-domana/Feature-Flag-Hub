from sqlalchemy import Column, Integer, String, Boolean, ForeignKey, Text
from sqlalchemy.orm import relationship

from app.database.database import Base


class Flag(Base):
    __tablename__ = "flags"

    id = Column(Integer, primary_key=True, index=True)

    name = Column(String(100), nullable=False)
    key = Column(String(100), unique=True, nullable=False)

    description = Column(Text, nullable=True)

    type = Column(String,default="boolean")

    enabled = Column(Boolean, default=False)

    environment_id = Column(
        Integer,
        ForeignKey("environments.id"),
        nullable=False
    )

    environment = relationship(
        "Environment",
        back_populates="flags"
    )