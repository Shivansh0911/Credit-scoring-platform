# DhanMitr — Credit Oracle

> Credit scoring platform for the underserved. ML-powered, SHAP-explainable, designed with the precision of an Indian government ledger.

---

## Design Philosophy

Most fintech dashboards are either Bloomberg-terminal cosplay or neobank soft-launch lilac gradients. DhanMitr is neither. The reference aesthetic is **Indian government passbook meets precision instrument** — ink-on-paper typography, a verdict ring that fills like a rubber stamp of approval, zero decorative motion.

The signature element: the **Score Ring** — a thick, segmented arc that fills clockwise as the score resolves, each segment corresponding to a risk tier rendered in ink-like strokes.

---

## Architecture

```
dhanmitr/
├── backend/          FastAPI — scoring engine, SQLite persistence
│   └── app/
│       ├── main.py
│       ├── config.py
│       ├── database.py
│       ├── models/       SQLAlchemy ORM models
│       ├── schemas/      Pydantic request/response schemas
│       ├── services/     Scoring algorithm + feature importances
│       └── routes/       REST API endpoints
│
└── frontend/         React 18 + Vite + Tailwind CSS + Framer Motion
    └── src/
        ├── api/          Axios client
        ├── store/        Zustand global state
        ├── hooks/        useCountUp animation hook
        ├── components/
        │   ├── layout/   Sidebar + animated Layout wrapper
        │   ├── score/    ScoreRing, RiskBadge, FeatureBar
        │   ├── dashboard/ StatCard, ScoreDistributionChart, RecentScoresTable
        │   └── ui/       FormField, Input, Select, StepIndicator
        └── pages/        Login, Dashboard, ScoreApplicant, ScoreResult,
                          ApplicantHistory, ApplicantDetail
```

---

## Colour Tokens

| Token | Hex | Purpose |
|---|---|---|
| `ink` | `#1A1A2E` | Page background |
| `ledger` | `#16213E` | Card surfaces |
| `paper` | `#E8E0D0` | Primary text |
| `ruling` | `#2A2A4A` | Borders, dividers |
| `vermillion` | `#C1440E` | CTAs, active states |
| `sap` | `#4A7C59` | Success, Green band |

Risk band colours (data only):
- Green (750–1000): `#4A7C59`
- Amber (500–749): `#B87333`
- Red (0–499):     `#8B1A1A`

---

## Scoring Algorithm

The credit score (0–1000) is computed from three feature groups:

**Repayment History (45% weight)**
- `repayment_history` — historical on-time record (scale 1–5)
- `emi_timeliness` — EMI on-time percentage
- `default_record` — number of defaults (inverse)
- `credit_utilization` — % of credit limit used (inverse)

**Alternative Data (35% weight)**
- `mobile_payments` — mobile bill payment consistency
- `utility_payments` — electricity/water bill consistency
- `rent_payments` — rental payment consistency
- `employment_stability` — type × tenure score

**Loan Request (20% weight)**
- `income_adequacy` — monthly income / implied EMI ratio
- `loan_burden` — existing active loans (inverse)
- `loan_purpose_risk` — purpose-specific risk factor

Feature importances are computed as weighted contributions relative to portfolio average — presented as SHAP-style positive/negative bars in the UI.

**Risk Bands:**
- Green: 750–1000 — Approve
- Amber: 500–749 — Conditional (collateral/guarantor)
- Red: 0–499 — Decline, recommend 6–12 month rebuild

---

## Animation Spec

All motion exists to communicate meaning, not to entertain.

| Trigger | What | Duration | Easing |
|---|---|---|---|
| Score arrives | Ring fills clockwise | 1.4s | `cubic-bezier(0.16, 1, 0.3, 1)` |
| Score arrives | Number counts from 0 | 1.4s | same |
| Dashboard load | Stat cards stagger in | 320ms × 40ms delay | `ease-out` |
| Score result | Feature bars expand | 500ms × 60ms stagger | `ease-out` |
| Page change | Fade + 8px Y offset | 200ms | `ease-out` |
| Table row hover | Left vermillion border | 120ms | instant |
| Risk badge | Scale 0.85→1 at 1.2s delay | 200ms | `ease-out` |

---

## Quick Start

### Prerequisites
- Python 3.11+
- Node.js 20+

### Backend

```bash
cd backend
python -m venv .venv
# Windows:
.venv\Scripts\activate
# Mac/Linux:
source .venv/bin/activate

pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

API docs: http://localhost:8000/docs

### Frontend

```bash
cd frontend
npm install
npm run dev
```

App: http://localhost:5173

> Login with any email + any password (demo mode).

---

## API Reference

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/v1/score` | Score an applicant, persist result |
| `GET` | `/api/v1/applicants` | List all scored applicants |
| `GET` | `/api/v1/applicants/{id}` | Full detail for one applicant |
| `GET` | `/api/v1/dashboard/stats` | Aggregate stats + score distribution |
| `GET` | `/health` | Health check |

### Score Request Payload

```json
{
  "name": "Ramesh Kumar",
  "repayment_score": 2,
  "emi_on_time_percent": 88,
  "defaults_count": 0,
  "credit_utilization": 35,
  "mobile_bill_payments": 1,
  "utility_payments": 2,
  "rent_payments": 1,
  "employment_type": "salaried",
  "years_employed": 4,
  "loan_amount": 150000,
  "loan_purpose": "agriculture",
  "monthly_income": 22000,
  "existing_loans_count": 1
}
```

### Score Response

```json
{
  "applicant_id": "DM-A1B2C3D4",
  "name": "Ramesh Kumar",
  "composite_score": 812,
  "risk_band": "Green",
  "income_estimate": 23100.0,
  "recommendation": "Applicant demonstrates strong creditworthiness...",
  "feature_importances": [
    { "feature": "repayment_history", "label": "Repayment History", "value": 8.4, "direction": "positive" },
    ...
  ],
  "created_at": "2026-06-29T14:32:00Z"
}
```

---

## Production Checklist

- [ ] Replace `SECRET_KEY` in `.env` with a 32-char random string
- [ ] Set `ALLOWED_ORIGINS` to your deployed frontend URL
- [ ] Switch `DATABASE_URL` to PostgreSQL for production
- [ ] Add authentication middleware (JWT / OAuth2)
- [ ] Add rate limiting on `/api/v1/score`
- [ ] Set up proper logging (structured JSON)
- [ ] Replace dummy scoring with trained XGBoost model + real SHAP

---

## Replacing the Dummy Model

The scoring logic lives entirely in [backend/app/services/scorer.py](backend/app/services/scorer.py). To swap in a real model:

1. Train an XGBoost or LightGBM model on your credit dataset
2. Serialize with `joblib.dump(model, 'model.joblib')`
3. Load it in `scorer.py` and replace the weighted computation with `model.predict_proba(X)`
4. Compute real SHAP values with `shap.TreeExplainer(model).shap_values(X)`
5. Map SHAP values back to the `FeatureImportance` schema

The API contract, UI, and database schema do not change.

---

## Tech Stack

| Layer | Tech |
|---|---|
| Backend | FastAPI, SQLAlchemy, SQLite, Pydantic v2 |
| Frontend | React 18, Vite 5, Tailwind CSS 3 |
| Animation | Framer Motion 11 |
| Charts | Recharts |
| State | Zustand |
| Routing | React Router v6 |
| Typography | DM Serif Display, IBM Plex Sans, IBM Plex Mono |

---

*DhanMitr — because a rural loan officer should trust it.*
