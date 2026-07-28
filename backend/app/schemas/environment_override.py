from pydantic import BaseModel

class EnvironmentOverrideCreate(BaseModel):
    flag_id: int
    environment_id: int
    enabled: bool


class EnvironmentOverrideResponse(EnvironmentOverrideCreate):
    id: int

    class Config:
        from_attributes = True