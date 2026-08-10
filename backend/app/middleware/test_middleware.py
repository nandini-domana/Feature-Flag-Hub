from fastapi import FastAPI
from app.middleware.flag_client import FlagClient

app = FastAPI()

flag_client = FlagClient(
    api_url="http://127.0.0.1:8000/flags/"
)


@app.get("/")
def home():
    return {
        "message": "Middleware Test Running"
    }


@app.get("/feature")
def feature():

    if flag_client.is_enabled("new_dashboard"):
        return {
            "feature": "New Dashboard Enabled"
        }

    return {
        "feature": "Old Dashboard"
    }