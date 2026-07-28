from fastapi import APIRouter

router = APIRouter(
    prefix="/percentage-rollout",
    tags=["Percentage Rollout"]
)

@router.get("/")
def get_percentage_rollout():
    return {
        "message": "Percentage Rollout API Working"
    }