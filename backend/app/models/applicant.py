from sqlalchemy import Column, Integer, String, Float, DateTime, JSON, Text
from sqlalchemy.sql import func
from ..database import Base


class Applicant(Base):
    __tablename__ = "applicants"

    id = Column(Integer, primary_key=True, index=True)
    applicant_id = Column(String(50), unique=True, index=True)
    name = Column(String(200))

    # Repayment history
    repayment_score = Column(Integer)
    emi_on_time_percent = Column(Float)
    defaults_count = Column(Integer)
    credit_utilization = Column(Float)

    # Alternative data
    mobile_bill_payments = Column(Integer)
    utility_payments = Column(Integer)
    rent_payments = Column(Integer)
    employment_type = Column(String(50))
    years_employed = Column(Float)

    # Loan request
    loan_amount = Column(Float)
    loan_purpose = Column(String(100))
    monthly_income = Column(Float)
    existing_loans_count = Column(Integer)

    # Score output
    composite_score = Column(Integer)
    risk_band = Column(String(20))
    income_estimate = Column(Float)
    recommendation = Column(Text)
    feature_importances = Column(JSON)

    created_at = Column(DateTime(timezone=True), server_default=func.now())
