from fastapi import APIRouter

router = APIRouter(
    prefix="/groups",
    tags=["Group Targeting"]
)

groups = [
    {
        "id": 1,
        "name": "Admins"
    },
    {
        "id": 2,
        "name": "Developers"
    },
    {
        "id": 3,
        "name": "Testers"
    }
]

@router.get("/")
def get_groups():
    return groups

@router.post("/")
def create_group(group: dict):

    new_group = {
        "id": len(groups) + 1,
        "name": group["name"]
    }

    groups.append(new_group)

    return new_group

@router.delete("/{group_id}")
def delete_group(group_id: int):

    global groups

    groups = [
        group
        for group in groups
        if group["id"] != group_id
    ]

    return {
        "message": "Group deleted successfully"
    }

@router.post("/{flag_id}")
def add_group_target(flag_id: int, group_id: int):

    print("Flag ID:", flag_id)
    print("Group ID:", group_id)

    return {
        "message": "Group added successfully",
        "flag_id": flag_id,
        "group_id": group_id
    }