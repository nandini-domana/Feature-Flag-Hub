from fastapi import APIRouter

router = APIRouter(
    prefix="/feature-flags",
    tags=["Targeting"]
)

whitelist_users = []

@router.get("/{flag_id}/users")
def get_whitelist_users(flag_id: int):
    return [
        user
        for user in whitelist_users
        if user["flag_id"] == flag_id
    ]

@router.post("/{flag_id}/users")
def add_whitelist_user(flag_id: int, user_id: int):

    for user in whitelist_users:
        if user["flag_id"] == flag_id and user["user_id"] == user_id:
            return {
                "message": "User already exists"
            }

    new_user = {
        "id": len(whitelist_users) + 1,
        "flag_id": flag_id,
        "user_id": user_id
    }

    whitelist_users.append(new_user)

    return {
        "message": "User added",
        "data": new_user
    }

@router.delete("/{flag_id}/users/{user_id}")
def delete_whitelist_user(flag_id: int, user_id: int):
    return {
        "message": "User removed",
        "flag_id": flag_id,
        "user_id": user_id
    }

@router.get("/{flag_id}/rules")
def get_targeting_rules(flag_id: int):
    return []


@router.post("/{flag_id}/rules")
def create_targeting_rule(flag_id: int, rule: dict):
    return {
        "message": "Rule created",
        "flag_id": flag_id,
        "rule": rule
    }


@router.delete("/rules/{rule_id}")
def delete_targeting_rule(rule_id: int):
    return {
        "message": "Rule deleted",
        "rule_id": rule_id
    }