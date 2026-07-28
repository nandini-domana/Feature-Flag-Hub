from pydantic import BaseModel


class FeatureFlagCreate(BaseModel):
    name: str
    key: str
    description: str | None = None
    enabled: bool = False
    environment_id: int


class FeatureFlagResponse(FeatureFlagCreate):
    id: int

    class Config:
        from_attributes = True