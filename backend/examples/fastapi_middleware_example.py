"""
FastAPI Middleware Integration Example
--------------------------------------

This example shows how an application can connect to the
Feature Flag Management API using middleware.

Author: Nandini Domana
"""

from fastapi import FastAPI, Request
from starlette.middleware.base import BaseHTTPMiddleware
import requests

FEATURE_FLAG_API = "http://127.0.0.1:8000"


class FeatureFlagMiddleware(BaseHTTPMiddleware):
    async def dispatch(self, request: Request, call_next):
        try:
            response = requests.get(
                f"{FEATURE_FLAG_API}/feature-flags"
            )

            if response.status_code == 200:
                request.state.flags = response.json()
            else:
                request.state.flags = []

        except Exception:
            request.state.flags = []

        response = await call_next(request)
        return response


app = FastAPI()

app.add_middleware(FeatureFlagMiddleware)


@app.get("/")
async def home(request: Request):
    return {
        "message": "Feature Flag Middleware Example",
        "flags_loaded": len(request.state.flags),
        "flags": request.state.flags,
    }