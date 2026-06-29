from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
from ..database import get_db
from ..schemas.applicant import DashboardStats
from ..models.applicant import Applicant

router = APIRouter(prefix="/api/v1/dashboard", tags=["dashboard"])


@router.get("/stats", response_model=DashboardStats)
def get_stats(db: Session = Depends(get_db)):
    total = db.query(func.count(Applicant.id)).scalar() or 0
    avg_score = db.query(func.avg(Applicant.composite_score)).scalar() or 0

    green = db.query(func.count(Applicant.id)).filter(Applicant.risk_band == "Green").scalar() or 0
    amber = db.query(func.count(Applicant.id)).filter(Applicant.risk_band == "Amber").scalar() or 0
    red = db.query(func.count(Applicant.id)).filter(Applicant.risk_band == "Red").scalar() or 0

    green_pct = (green / total * 100) if total else 0
    amber_pct = (amber / total * 100) if total else 0
    red_pct = (red / total * 100) if total else 0

    bands = [
        {"range": "0–199", "count": 0},
        {"range": "200–399", "count": 0},
        {"range": "400–599", "count": 0},
        {"range": "600–749", "count": 0},
        {"range": "750–899", "count": 0},
        {"range": "900–1000", "count": 0},
    ]

    scores = db.query(Applicant.composite_score).all()
    for (s,) in scores:
        if s < 200:
            bands[0]["count"] += 1
        elif s < 400:
            bands[1]["count"] += 1
        elif s < 600:
            bands[2]["count"] += 1
        elif s < 750:
            bands[3]["count"] += 1
        elif s < 900:
            bands[4]["count"] += 1
        else:
            bands[5]["count"] += 1

    return DashboardStats(
        total_applicants=total,
        average_score=round(avg_score, 1),
        green_band_percent=round(green_pct, 1),
        amber_band_percent=round(amber_pct, 1),
        red_band_percent=round(red_pct, 1),
        score_distribution=bands,
    )
