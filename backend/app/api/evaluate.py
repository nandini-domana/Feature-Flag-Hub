from fastapi import APIRouter

router = APIRouter(
    prefix="/evaluate",
    tags=["Evaluate"]
)

@router.post("/{flag_id}")
def evaluate_flag(
    flag_id: int,
    user_id: int,
    environment: str
):

    return {
        "flag_id": flag_id,
        "user_id": user_id,
        "environment": environment,
        "enabled": True,
        "reason": "Evaluation completed successfully"
    }