from fastapi import APIRouter

router = APIRouter(
    prefix="/environment-overrides",
    tags=["Environment Overrides"]
)

overrides = {}
next_id = 1


@router.get("/{flag_id}")
def get_environment_overrides(flag_id: int):
    return overrides.get(flag_id, [])


@router.post("/{flag_id}")
def save_environment_override(
    flag_id: int,
    environment: str,
    enabled: bool
):
    global next_id

    if flag_id not in overrides:
        overrides[flag_id] = []

    overrides[flag_id].append({
        "id": next_id,
        "environment": environment,
        "enabled": enabled
    })

    next_id += 1

    return {
        "message": "Override saved successfully"
    }


@router.delete("/{override_id}")
def delete_environment_override(override_id: int):

    for flag_id in overrides:
        overrides[flag_id] = [
            item
            for item in overrides[flag_id]
            if item["id"] != override_id
        ]

    return {
        "message": "Override deleted successfully"
    }