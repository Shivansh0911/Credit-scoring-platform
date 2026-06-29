import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import ScoreRing from '../components/score/ScoreRing'
import RiskBadge from '../components/score/RiskBadge'
import FeatureBar from '../components/score/FeatureBar'
import useStore from '../store/useStore'

const BAND_LABEL_COLOR = { Green: 'text-band-green', Amber: 'text-[#B87333]', Red: 'text-band-red' }

export default function ScoreResult() {
  const result = useStore((s) => s.scoreResult)
  const clearResult = useStore((s) => s.clearScoreResult)
  const navigate = useNavigate()

  useEffect(() => {
    if (!result) navigate('/score')
  }, [result, navigate])

  if (!result) return null

  const { composite_score, risk_band, income_estimate, recommendation, feature_importances, applicant_id, name } = result

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-serif text-3xl text-paper tracking-tight">Credit Verdict</h1>
          <p className="mt-1 font-mono text-xs text-paper/40">{applicant_id} — {name}</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => { clearResult(); navigate('/score') }}
            className="btn-ghost"
          >
            Score Another
          </button>
          <button onClick={() => navigate('/applicants')} className="btn-ghost">
            View History
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Score ring column */}
        <div className="col-span-5">
          <div className="card p-8 flex flex-col items-center gap-4">
            <ScoreRing score={composite_score} />
            <RiskBadge band={risk_band} delay={1.2} />
          </div>
        </div>

        {/* Details column */}
        <div className="col-span-7 flex flex-col gap-4">
          {/* Income estimate + recommendation */}
          <div className="grid grid-cols-2 gap-4">
            <motion.div
              className="card p-5"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.32 }}
            >
              <p className="label mb-2">Estimated Monthly Income</p>
              <p className="font-serif text-2xl text-paper">
                ₹{Math.round(income_estimate).toLocaleString('en-IN')}
              </p>
            </motion.div>

            <motion.div
              className="card p-5"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.32 }}
            >
              <p className="label mb-2">Risk Band</p>
              <p className={`font-serif text-2xl ${BAND_LABEL_COLOR[risk_band]}`}>{risk_band}</p>
            </motion.div>
          </div>

          {/* Recommendation */}
          <motion.div
            className="card p-5"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.32 }}
          >
            <p className="label mb-2">Recommendation</p>
            <p className="text-sm font-sans text-paper/80 leading-relaxed">{recommendation}</p>
          </motion.div>

          {/* Feature importance */}
          <motion.div
            className="card p-5"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.32 }}
          >
            <p className="label mb-4">Feature Contributions</p>
            <div className="flex flex-col">
              {feature_importances.slice(0, 8).map((f, i) => (
                <FeatureBar key={f.feature} feature={f} delay={0.9 + i * 0.06} />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
