from fastapi import APIRouter

router = APIRouter(
    prefix="/audit",
    tags=["Audit Logs"]
)

audit_logs = []

def add_audit_log(action: str):
    audit_logs.append({
        "id": len(audit_logs) + 1,
        "action": action,
        "time": "Just Now"
    })

@router.get("/")
def get_logs():
    return audit_logs

@router.delete("/{log_id}")
def delete_log(log_id: int):
    global audit_logs

    audit_logs = [
        log for log in audit_logs
        if log["id"] != log_id
    ]

    return {
        "message": "Log deleted successfully"
    }