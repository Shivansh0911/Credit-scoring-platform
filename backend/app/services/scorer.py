import uuid
import random
from ..schemas.applicant import ApplicantInput, FeatureImportance


_EMPLOYMENT_STABILITY = {
    "salaried": 1.0,
    "self_employed": 0.75,
    "daily_wage": 0.45,
    "unemployed": 0.0,
}

_PURPOSE_RISK = {
    "agriculture": 0.85,
    "education": 0.90,
    "business": 0.78,
    "housing": 0.88,
    "medical": 0.82,
    "personal": 0.65,
}

_PAYMENT_SCORE = {1: 1.0, 2: 0.75, 3: 0.45, 4: 0.15}


def _normalize_repayment(score: int) -> float:
    return (6 - score) / 5.0


def _income_loan_ratio(income: float, loan: float) -> float:
    if loan == 0:
        return 1.0
    ratio = income / loan
    return min(ratio * 0.5, 1.0)


def _existing_loan_burden(count: int) -> float:
    return max(0.0, 1.0 - count * 0.12)


def score_applicant(data: ApplicantInput) -> dict:
    random.seed(hash(data.name + str(data.loan_amount)) % (2**31))

    # Compute normalised feature scores (0-1)
    f_repayment = _normalize_repayment(data.repayment_score)
    f_emi = data.emi_on_time_percent / 100.0
    f_defaults = max(0.0, 1.0 - data.defaults_count * 0.15)
    f_utilization = max(0.0, 1.0 - data.credit_utilization / 100.0 * 1.3)
    f_mobile = _PAYMENT_SCORE[data.mobile_bill_payments]
    f_utility = _PAYMENT_SCORE[data.utility_payments]
    f_rent = _PAYMENT_SCORE[data.rent_payments]
    f_employment = _EMPLOYMENT_STABILITY[data.employment_type]
    f_tenure = min(data.years_employed / 10.0, 1.0)
    f_income_loan = _income_loan_ratio(data.monthly_income, data.loan_amount / 120)
    f_loan_burden = _existing_loan_burden(data.existing_loans_count)
    f_purpose = _PURPOSE_RISK[data.loan_purpose]

    # Weighted contributions (weights sum to 1.0)
    contributions = {
        "repayment_history": (0.18, f_repayment, "Repayment History"),
        "emi_timeliness": (0.14, f_emi, "EMI Timeliness"),
        "default_record": (0.10, f_defaults, "Default Record"),
        "credit_utilization": (0.08, f_utilization, "Credit Utilization"),
        "mobile_payments": (0.07, f_mobile, "Mobile Bill Payments"),
        "utility_payments": (0.07, f_utility, "Utility Payments"),
        "rent_payments": (0.06, f_rent, "Rent Payments"),
        "employment_stability": (0.10, f_employment * (0.7 + f_tenure * 0.3), "Employment Stability"),
        "income_adequacy": (0.12, f_income_loan, "Income Adequacy"),
        "loan_burden": (0.05, f_loan_burden, "Existing Loan Burden"),
        "loan_purpose_risk": (0.03, f_purpose, "Loan Purpose Risk"),
    }

    # Raw weighted score
    raw_score = sum(w * v for w, v, _ in contributions.values())

    # Light noise for realistic variation (± 2%)
    noise = random.uniform(-0.02, 0.02)
    raw_score = max(0.0, min(1.0, raw_score + noise))

    composite_score = round(raw_score * 1000)

    risk_band = (
        "Green" if composite_score >= 750
        else "Amber" if composite_score >= 500
        else "Red"
    )

    income_estimate = data.monthly_income * (0.9 + random.uniform(-0.05, 0.15))

    recommendation = _build_recommendation(risk_band, composite_score, data)

    total = sum(w * v for w, v, _ in contributions.values()) or 1
    feature_importances = []
    for key, (weight, value, label) in contributions.items():
        contribution = (weight * value) / total
        avg_contribution = weight * 0.65 / total
        delta = contribution - avg_contribution
        feature_importances.append(
            FeatureImportance(
                feature=key,
                label=label,
                value=round(abs(delta) * 100, 2),
                direction="positive" if delta >= 0 else "negative",
            )
        )

    feature_importances.sort(key=lambda x: x.value, reverse=True)

    return {
        "applicant_id": f"DM-{uuid.uuid4().hex[:8].upper()}",
        "composite_score": composite_score,
        "risk_band": risk_band,
        "income_estimate": round(income_estimate, 2),
        "recommendation": recommendation,
        "feature_importances": [fi.model_dump() for fi in feature_importances],
    }


def _build_recommendation(band: str, score: int, data: ApplicantInput) -> str:
    if band == "Green":
        return (
            f"Applicant demonstrates strong creditworthiness (score {score}/1000). "
            f"Recommended for loan approval up to ₹{data.loan_amount:,.0f}. "
            "Repayment history and employment stability indicate low default risk."
        )
    elif band == "Amber":
        return (
            f"Applicant shows moderate creditworthiness (score {score}/1000). "
            "Recommend conditional approval with collateral or guarantor. "
            "Consider a reduced loan amount or shorter tenure to mitigate risk."
        )
    else:
        return (
            f"Applicant presents elevated credit risk (score {score}/1000). "
            "Loan approval not recommended at this time. "
            "Suggest applicant build repayment history over 6–12 months before re-applying."
        )
