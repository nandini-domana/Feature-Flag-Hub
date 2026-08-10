from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from datetime import datetime

from app.database.database import get_db
from app.models.flag import Flag
from app.models.cleanup_candidate import CleanupCandidate
from app.schemas.cleanup import CleanupCandidateResponse


router = APIRouter(
    prefix="/cleanup",
    tags=["Cleanup Suggestions"]
)


@router.get("/", response_model=list[CleanupCandidateResponse])
def get_cleanup_candidates(db: Session = Depends(get_db)):

    flags = db.query(Flag).all()

    existing_candidates = {
        candidate.flag_key: candidate
        for candidate in db.query(CleanupCandidate).all()
    }

    now = datetime.utcnow()

    for flag in flags:

        candidate = existing_candidates.get(flag.key)

        current_status = (
            "ROLLED_OUT"
            if flag.enabled
            else "DISABLED"
        )

        environment_name = (
            flag.environment.name
            if flag.environment
            else "Unknown"
        )

        if not candidate:

            candidate = CleanupCandidate(
                flag_key=flag.key,
                status_type=current_status,
                days_in_state=0,
                environment=environment_name,
                reviewed=False,
                reviewed_by=None,
                state_since=now,
                last_evaluated=now
            )

            db.add(candidate)

        else:

            # Update environment from the real Flag relationship
            candidate.environment = environment_name

            # If the flag changed state, start tracking
            # the new state from now.
            if candidate.status_type != current_status:

                candidate.status_type = current_status
                candidate.state_since = now
                candidate.days_in_state = 0
                candidate.reviewed = False
                candidate.reviewed_by = None

            else:

                # Calculate real number of days
                # from the stored state_since value.
                if candidate.state_since:

                    candidate.days_in_state = max(
                        0,
                        (now - candidate.state_since).days
                    )

            candidate.last_evaluated = now

    db.commit()

    return db.query(CleanupCandidate).all()


@router.patch("/{candidate_id}/review")
def mark_reviewed(
    candidate_id: int,
    db: Session = Depends(get_db)
):

    candidate = (
        db.query(CleanupCandidate)
        .filter(
            CleanupCandidate.id == candidate_id
        )
        .first()
    )

    if not candidate:

        return {
            "message": "Candidate not found"
        }

    candidate.reviewed = True
    candidate.reviewed_by = "admin"

    db.commit()

    return {
        "message": "Marked as reviewed"
    }