from pydantic import BaseModel

class PercentageRolloutCreate(BaseModel):
    flag_id: int
    percentage: int


class PercentageRolloutResponse(PercentageRolloutCreate):
    id: int

    class Config:
        from_attributes = True