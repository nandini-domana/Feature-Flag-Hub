from pydantic import BaseModel


class EnvironmentCreate(BaseModel):
    name: str
    slug: str
    description: str | None = None
    color: str | None = "#3B82F6"


class EnvironmentResponse(EnvironmentCreate):
    id: int
    is_default: bool
    total_flags: int =0
    enabled_flags: int=0
    created_at: str | None=None

    class Config:
        from_attributes = True