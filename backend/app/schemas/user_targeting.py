from pydantic import BaseModel

class UserTargetingCreate(BaseModel):
    flag_id: int
    user_id: str


class UserTargetingResponse(UserTargetingCreate):
    id: int

    class Config:
        from_attributes = True