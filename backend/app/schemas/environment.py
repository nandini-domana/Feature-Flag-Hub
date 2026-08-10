from pydantic import BaseModel


from pydantic import BaseModel, ConfigDict

class EnvironmentCreate(BaseModel):
    name: str
    slug: str
    description: str | None = None
    color: str = "#3B82F6"
    is_default: bool = False

    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "name": "Production",
                "slug": "prod",
                "description": "Production environment",
                "color": "#22C55E",
                "is_default": True
            }
        }
    )


class EnvironmentResponse(EnvironmentCreate):
    id: int
    is_default: bool
    total_flags: int =0
    enabled_flags: int=0
    created_at: str | None=None

    class Config:
        from_attributes = True