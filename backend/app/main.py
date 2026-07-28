from fastapi.middleware.cors import CORSMiddleware
from fastapi import FastAPI

from app.database.database import engine
from app.models.feature_flag import FeatureFlag
from app.models.environment import Environment
from app.models.feature_flag import FeatureFlag
from app.auth.auth import router as auth_router
from app.api.feature_flag import router as feature_flag_router
from app.api.flag import router as flag_router
from app.models.user import User
from app.api.dashboard import router as dashboard_router
from app.api.user_targeting import router as user_targeting_router
from app.api.environment import router as environment_router
from app.api.group_targeting import router as group_targeting_router
from app.api.percentage_rollout import router as percentage_router
from app.models.percentage_rollout import PercentageRollout
from app.api.environment_override import router as environment_override_router
from app.models.environment_override import EnvironmentOverride
from app.api.audit import router as audit_router
from app.models.audit_log import AuditLog
from app.api.evaluate import router as evaluate_router
from app.models.group_targeting import GroupTargeting

print("Feature Flag Router Imported Successfully!")

Environment.metadata.create_all(bind=engine)
User.metadata.create_all(bind=engine)
FeatureFlag.metadata.create_all(bind=engine)
GroupTargeting.metadata.create_all(bind=engine)
PercentageRollout.metadata.create_all(bind=engine)
EnvironmentOverride.metadata.create_all(bind=engine)
AuditLog.metadata.create_all(bind=engine)

app = FastAPI(
    title="Feature Flag Hub API",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:5174",
        "http://127.0.0.1:5174",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(environment_router)
app.include_router(user_targeting_router)
app.include_router(flag_router)
app.include_router(auth_router)
app.include_router(dashboard_router)
app.include_router(percentage_router)
app.include_router(group_targeting_router)
app.include_router(evaluate_router)
app.include_router(environment_override_router)
app.include_router(audit_router)

@app.get("/")
def root():
    return {"message": "Feature Flag Hub Backend Running 🚀"}

@app.get("/health")
def health():
    return {"status": "healthy"}