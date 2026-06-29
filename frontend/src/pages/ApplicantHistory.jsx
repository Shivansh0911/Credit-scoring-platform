import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { listApplicants } from '../api/client'

const BAND_STYLES = {
  Green: 'text-band-green',
  Amber: 'text-[#B87333]',
  Red: 'text-band-red',
}

export default function ApplicantHistory() {
  const [applicants, setApplicants] = useState([])
  const [loading, setLoading] = useState(true)
  const [hovered, setHovered] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    listApplicants(0, 100)
      .then((r) => setApplicants(r.data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-serif text-3xl text-paper tracking-tight">Applicant History</h1>
          <p className="mt-1 text-sm font-sans text-paper/50">All scored applicants — click a row to view detail</p>
        </div>
        <button onClick={() => navigate('/score')} className="btn-primary">Score New</button>
      </div>

      <div className="card overflow-hidden">
        {loading ? (
          <div className="py-12 text-center text-paper/40 font-mono text-sm">Loading…</div>
        ) : applicants.length === 0 ? (
          <div className="py-12 text-center text-paper/40 font-sans text-sm">No applicants yet</div>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="border-b border-ruling">
                {['ID', 'Name', 'Score', 'Band', 'Employment', 'Loan Amount', 'Purpose', 'Date'].map((h) => (
                  <th key={h} className="px-4 py-3 text-left label">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {applicants.map((a, i) => (
                <motion.tr
                  key={a.applicant_id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.02 }}
                  className="border-b border-ruling/40 cursor-pointer transition-colors duration-150"
                  style={{
                    background: hovered === a.applicant_id ? '#2A2A4A' : 'transparent',
                    borderLeft: hovered === a.applicant_id ? '2px solid #C1440E' : '2px solid transparent',
                  }}
                  onMouseEnter={() => setHovered(a.applicant_id)}
                  onMouseLeave={() => setHovered(null)}
                  onClick={() => navigate(`/applicants/${a.applicant_id}`)}
                >
                  <td className="px-4 py-3 font-mono text-xs text-paper/50">{a.applicant_id}</td>
                  <td className="px-4 py-3 text-sm font-sans text-paper">{a.name}</td>
                  <td className="px-4 py-3 font-mono text-sm text-paper font-semibold">{a.composite_score}</td>
                  <td className={`px-4 py-3 text-xs font-sans font-semibold tracking-widest ${BAND_STYLES[a.risk_band]}`}>
                    {a.risk_band.toUpperCase()}
                  </td>
                  <td className="px-4 py-3 text-sm font-sans text-paper/60 capitalize">{a.employment_type?.replace('_', ' ')}</td>
                  <td className="px-4 py-3 font-mono text-sm text-paper/70">₹{a.loan_amount?.toLocaleString('en-IN')}</td>
                  <td className="px-4 py-3 text-sm font-sans text-paper/60 capitalize">{a.loan_purpose}</td>
                  <td className="px-4 py-3 font-mono text-xs text-paper/40">
                    {new Date(a.created_at).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
