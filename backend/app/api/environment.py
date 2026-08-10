from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.models.environment import Environment
from app.models.flag import Flag
from app.schemas.environment import EnvironmentCreate, EnvironmentResponse

router = APIRouter(prefix="/environments", tags=["Environments"])


# Create Environment
@router.post(
    "/",
    response_model=EnvironmentResponse,
    summary="Create Environment",
    description="Creates a new environment."
)
def create_environment(
    environment: EnvironmentCreate,
    db: Session = Depends(get_db)
):
    existing = db.query(Environment).filter(
        Environment.slug == environment.slug
    ).first()

    if existing:
        raise HTTPException(
            status_code=400,
            detail="Environment already exists"
        )

    env = Environment(
        name=environment.name,
        slug=environment.slug,
        description=environment.description,
        color=environment.color
    )

    db.add(env)
    db.commit()
    db.refresh(env)

    return env


# Get All Environments

# Get Single Environment
@router.get(
    "/",
    response_model=list[EnvironmentResponse],
    summary="Get All Environments",
    description="Returns all environments."
)
def get_environments(db: Session = Depends(get_db)):

    environments = db.query(Environment).all()

    result = []

    for env in environments:

        total_flags = db.query(Flag).filter(
            Flag.environment_id == env.id
        ).count()

        enabled_flags = db.query(Flag).filter(
            Flag.environment_id == env.id,
            Flag.enabled == True
        ).count()

        result.append({
            "id": env.id,
            "name": env.name,
            "slug": env.slug,
            "description": env.description,
            "color": env.color,
            "is_default": env.is_default,
            "total_flags": total_flags,
            "enabled_flags": enabled_flags
        })

    return result


# Update Environment
@router.put(
    "/{environment_id}",
    response_model=EnvironmentResponse,
    summary="Update Environment",
    description="Updates an existing environment."
)
def update_environment(
    environment_id: int,
    environment: EnvironmentCreate,
    db: Session = Depends(get_db)
):
    env = db.query(Environment).filter(
        Environment.id == environment_id
    ).first()

    if not env:
        raise HTTPException(
            status_code=404,
            detail="Environment not found"
        )

    env.name = environment.name
    env.slug = environment.slug
    env.description = environment.description
    env.color = environment.color

    db.commit()
    db.refresh(env)

    return env


# Delete Environment
@router.delete(
    "/{environment_id}",
    summary="Delete Environment",
    description="Deletes an environment."
)
def delete_environment(
    environment_id: int,
    db: Session = Depends(get_db)
):
    env = db.query(Environment).filter(
        Environment.id == environment_id
    ).first()

    if not env:
        raise HTTPException(
            status_code=404,
            detail="Environment not found"
        )

    db.delete(env)
    db.commit()

    return {
        "message": "Environment deleted successfully"
    }