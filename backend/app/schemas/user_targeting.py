from pydantic import BaseModel,ConfigDict

class UserTargetingCreate(BaseModel):
    flag_id: int
    user_id: str
model_config = ConfigDict(
    json_schema_extra={
        "example": {
            "condition": "country",
            "value": "India",
            "enabled": True,
            "priority": 1
        }
    }
)

class UserTargetingResponse(UserTargetingCreate):
    id: int

    class Config:
        from_attributes = True