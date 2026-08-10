from pydantic import BaseModel
from datetime import datetime


class CleanupCandidateResponse(BaseModel):
    id: int
    flag_key: str
    status_type: str
    days_in_state: int
    environment: str
    reviewed: bool
    reviewed_by: str | None = None
    state_since: datetime
    last_evaluated: datetime

    class Config:
        from_attributes = True