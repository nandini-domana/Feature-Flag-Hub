from pydantic import BaseModel

class EvaluationRequest(BaseModel):
    user_id: int
    environment: str
    country: str