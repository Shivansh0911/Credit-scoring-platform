from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime


class ApplicantInput(BaseModel):
    name: str
    # Step 1 — Repayment History
    repayment_score: int = Field(..., ge=1, le=5, description="1=Always on time, 5=Defaulted")
    emi_on_time_percent: float = Field(..., ge=0, le=100)
    defaults_count: int = Field(..., ge=0, le=20)
    credit_utilization: float = Field(..., ge=0, le=100)
    # Step 2 — Alternative Data
    mobile_bill_payments: int = Field(..., ge=1, le=4, description="1=Excellent, 4=Poor")
    utility_payments: int = Field(..., ge=1, le=4)
    rent_payments: int = Field(..., ge=1, le=4)
    employment_type: str = Field(..., pattern="^(salaried|self_employed|daily_wage|unemployed)$")
    years_employed: float = Field(..., ge=0, le=50)
    # Step 3 — Loan Request
    loan_amount: float = Field(..., gt=0)
    loan_purpose: str = Field(..., pattern="^(business|agriculture|education|medical|housing|personal)$")
    monthly_income: float = Field(..., ge=0)
    existing_loans_count: int = Field(..., ge=0, le=20)


class FeatureImportance(BaseModel):
    feature: str
    label: str
    value: float
    direction: str  # "positive" | "negative"


class ScoringResult(BaseModel):
    applicant_id: str
    name: str
    composite_score: int
    risk_band: str
    income_estimate: float
    recommendation: str
    feature_importances: list[FeatureImportance]
    created_at: datetime


class ApplicantSummary(BaseModel):
    id: int
    applicant_id: str
    name: str
    composite_score: int
    risk_band: str
    employment_type: Optional[str] = None
    loan_amount: Optional[float] = None
    loan_purpose: Optional[str] = None
    created_at: datetime

    model_config = {"from_attributes": True}


class ApplicantDetail(ApplicantSummary):
    repayment_score: int
    emi_on_time_percent: float
    defaults_count: int
    credit_utilization: float
    mobile_bill_payments: int
    utility_payments: int
    rent_payments: int
    years_employed: float
    monthly_income: float
    existing_loans_count: int
    income_estimate: float
    recommendation: str
    feature_importances: list[FeatureImportance]

    model_config = {"from_attributes": True}


class DashboardStats(BaseModel):
    total_applicants: int
    average_score: float
    green_band_percent: float
    amber_band_percent: float
    red_band_percent: float
    score_distribution: list[dict]
