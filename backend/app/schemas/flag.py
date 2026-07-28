from pydantic import BaseModel


class FlagCreate(BaseModel):
    name: str
    key: str
    description: str | None = None
    type: str = "boolean"
    enabled: bool = False
    environment_id: int


class FlagResponse(FlagCreate):
    id: int
    name: str
    key: str
    description: str | None=None
    type: str
    enabled: bool
    environment_id: int

    class Config:
        from_attributes = True