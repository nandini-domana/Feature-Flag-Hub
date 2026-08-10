from pydantic import BaseModel


from pydantic import BaseModel, ConfigDict

class FlagCreate(BaseModel):
    name: str
    key: str
    description: str
    type: str
    enabled: bool
    environment_id: int

    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "name": "New Dashboard",
                "key": "new_dashboard",
                "description": "Controls the new dashboard feature",
                "type": "boolean",
                "enabled": True,
                "environment_id": 1
            }
        }
    )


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