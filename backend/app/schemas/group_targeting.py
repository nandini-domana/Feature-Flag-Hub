from pydantic import BaseModel


class GroupTargetingCreate(BaseModel):
    flag_id: int
    group_name: str


class GroupTargetingResponse(GroupTargetingCreate):
    id: int

    class Config:
        from_attributes = True