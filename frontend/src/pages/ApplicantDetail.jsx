import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import ScoreRing from '../components/score/ScoreRing'
import RiskBadge from '../components/score/RiskBadge'
import FeatureBar from '../components/score/FeatureBar'
import { getApplicant } from '../api/client'

const DL = ({ label, value }) => (
  <div className="flex flex-col gap-0.5">
    <span className="label">{label}</span>
    <span className="text-sm font-sans text-paper">{value ?? '—'}</span>
  </div>
)

const EMPLOYMENT_LABELS = {
  salaried: 'Salaried',
  self_employed: 'Self-employed',
  daily_wage: 'Daily Wage',
  unemployed: 'Unemployed',
}

const PAYMENT_LABELS = { 1: 'Excellent', 2: 'Good', 3: 'Fair', 4: 'Poor' }

export default function ApplicantDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [applicant, setApplicant] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    getApplicant(id)
      .then((r) => setApplicant(r.data))
      .catch(() => setError('Applicant not found'))
  }, [id])

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[40vh] gap-4">
        <p className="text-paper/50 font-sans">{error}</p>
        <button onClick={() => navigate('/applicants')} className="btn-ghost">Back to History</button>
      </div>
    )
  }

  if (!applicant) {
    return (
      <div className="flex items-center justify-center min-h-[40vh]">
        <p className="text-paper/40 font-mono text-sm">Loading…</p>
      </div>
    )
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <button
            onClick={() => navigate('/applicants')}
            className="text-paper/40 text-xs font-sans hover:text-paper/70 mb-2 block transition-colors"
          >
            ← Applicant History
          </button>
          <h1 className="font-serif text-3xl text-paper tracking-tight">{applicant.name}</h1>
          <p className="font-mono text-xs text-paper/40 mt-1">{applicant.applicant_id}</p>
        </div>
        <RiskBadge band={applicant.risk_band} delay={0} />
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Left: ring + score */}
        <div className="col-span-4">
          <motion.div
            className="card p-6 flex flex-col items-center gap-4"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <ScoreRing score={applicant.composite_score} />
            <p className="text-xs font-mono text-paper/40">
              Scored {new Date(applicant.created_at).toLocaleDateString('en-IN', {
                day: '2-digit', month: 'long', year: 'numeric'
              })}
            </p>
          </motion.div>
        </div>

        {/* Right: details */}
        <div className="col-span-8 flex flex-col gap-4">
          {/* Recommendation */}
          <motion.div className="card p-5" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <p className="label mb-2">Recommendation</p>
            <p className="text-sm font-sans text-paper/80 leading-relaxed">{applicant.recommendation}</p>
          </motion.div>

          {/* Data grid */}
          <motion.div className="card p-5" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
            <p className="label mb-4">Repayment Profile</p>
            <div className="grid grid-cols-4 gap-4">
              <DL label="EMI On-Time" value={`${applicant.emi_on_time_percent}%`} />
              <DL label="Defaults" value={applicant.defaults_count} />
              <DL label="Credit Util." value={`${applicant.credit_utilization}%`} />
              <DL label="Est. Income" value={`₹${Math.round(applicant.income_estimate).toLocaleString('en-IN')}`} />
            </div>
          </motion.div>

          <motion.div className="card p-5" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <p className="label mb-4">Alternative Data</p>
            <div className="grid grid-cols-4 gap-4">
              <DL label="Mobile Bills" value={PAYMENT_LABELS[applicant.mobile_bill_payments]} />
              <DL label="Utility" value={PAYMENT_LABELS[applicant.utility_payments]} />
              <DL label="Rent" value={PAYMENT_LABELS[applicant.rent_payments]} />
              <DL label="Employment" value={EMPLOYMENT_LABELS[applicant.employment_type]} />
            </div>
          </motion.div>

          <motion.div className="card p-5" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
            <p className="label mb-4">Loan Request</p>
            <div className="grid grid-cols-4 gap-4">
              <DL label="Amount" value={`₹${applicant.loan_amount.toLocaleString('en-IN')}`} />
              <DL label="Purpose" value={applicant.loan_purpose} />
              <DL label="Monthly Income" value={`₹${applicant.monthly_income.toLocaleString('en-IN')}`} />
              <DL label="Active Loans" value={applicant.existing_loans_count} />
            </div>
          </motion.div>

          {/* Feature bars */}
          <motion.div className="card p-5" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <p className="label mb-4">Feature Contributions</p>
            {(applicant.feature_importances || []).slice(0, 8).map((f, i) => (
              <FeatureBar key={f.feature} feature={f} delay={0.3 + i * 0.04} />
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  )
}
