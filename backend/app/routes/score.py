import asyncio
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..database import get_db
from ..schemas.applicant import ApplicantInput, ScoringResult
from ..services.scorer import score_applicant
from ..models.applicant import Applicant

router = APIRouter(prefix="/api/v1", tags=["scoring"])


@router.post("/score", response_model=ScoringResult)
async def score(data: ApplicantInput, db: Session = Depends(get_db)):
    await asyncio.sleep(1.5)

    result = score_applicant(data)

    existing = db.query(Applicant).filter(Applicant.name == data.name).first()
    if existing:
        raise HTTPException(
            status_code=409,
            detail=f"Applicant '{data.name}' already scored. Use a different name or check history.",
        )

    record = Applicant(
        applicant_id=result["applicant_id"],
        name=data.name,
        repayment_score=data.repayment_score,
        emi_on_time_percent=data.emi_on_time_percent,
        defaults_count=data.defaults_count,
        credit_utilization=data.credit_utilization,
        mobile_bill_payments=data.mobile_bill_payments,
        utility_payments=data.utility_payments,
        rent_payments=data.rent_payments,
        employment_type=data.employment_type,
        years_employed=data.years_employed,
        loan_amount=data.loan_amount,
        loan_purpose=data.loan_purpose,
        monthly_income=data.monthly_income,
        existing_loans_count=data.existing_loans_count,
        composite_score=result["composite_score"],
        risk_band=result["risk_band"],
        income_estimate=result["income_estimate"],
        recommendation=result["recommendation"],
        feature_importances=result["feature_importances"],
    )
    db.add(record)
    db.commit()
    db.refresh(record)

    return ScoringResult(
        applicant_id=result["applicant_id"],
        name=data.name,
        composite_score=result["composite_score"],
        risk_band=result["risk_band"],
        income_estimate=result["income_estimate"],
        recommendation=result["recommendation"],
        feature_importances=result["feature_importances"],
        created_at=record.created_at,
    )
