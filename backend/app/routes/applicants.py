from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..database import get_db
from ..schemas.applicant import ApplicantSummary, ApplicantDetail
from ..models.applicant import Applicant

router = APIRouter(prefix="/api/v1/applicants", tags=["applicants"])


@router.get("", response_model=list[ApplicantSummary])
def list_applicants(skip: int = 0, limit: int = 50, db: Session = Depends(get_db)):
    applicants = (
        db.query(Applicant)
        .order_by(Applicant.created_at.desc())
        .offset(skip)
        .limit(limit)
        .all()
    )
    return applicants


@router.get("/{applicant_id}", response_model=ApplicantDetail)
def get_applicant(applicant_id: str, db: Session = Depends(get_db)):
    record = (
        db.query(Applicant)
        .filter(Applicant.applicant_id == applicant_id)
        .first()
    )
    if not record:
        raise HTTPException(status_code=404, detail="Applicant not found")
    return record
