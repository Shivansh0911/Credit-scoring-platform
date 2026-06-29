import { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'

const BAND_STYLES = {
  Green: 'text-band-green',
  Amber: 'text-[#B87333]',
  Red: 'text-band-red',
}

export default function RecentScoresTable({ applicants = [] }) {
  const [hovered, setHovered] = useState(null)
  const navigate = useNavigate()

  return (
    <motion.div
      className="card overflow-hidden"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.26, duration: 0.32, ease: 'easeOut' }}
    >
      <div className="px-5 py-4 border-b border-ruling">
        <h2 className="text-sm font-sans font-semibold text-paper">Recent Scores</h2>
      </div>

      {applicants.length === 0 ? (
        <div className="px-5 py-10 text-center text-paper/40 text-sm font-sans">
          No applicants scored yet
        </div>
      ) : (
        <table className="w-full">
          <thead>
            <tr className="border-b border-ruling">
              {['ID', 'Name', 'Score', 'Band', 'Date'].map((h) => (
                <th key={h} className="px-4 py-2.5 text-left label">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {applicants.map((a, i) => (
              <motion.tr
                key={a.applicant_id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.03 }}
                className="border-b border-ruling/50 cursor-pointer transition-colors duration-150"
                style={{
                  background: hovered === a.applicant_id ? '#2A2A4A' : 'transparent',
                  borderLeft: hovered === a.applicant_id ? '2px solid #C1440E' : '2px solid transparent',
                }}
                onMouseEnter={() => setHovered(a.applicant_id)}
                onMouseLeave={() => setHovered(null)}
                onClick={() => navigate(`/applicants/${a.applicant_id}`)}
              >
                <td className="px-4 py-3 font-mono text-xs text-paper/60">{a.applicant_id}</td>
                <td className="px-4 py-3 text-sm font-sans text-paper">{a.name}</td>
                <td className="px-4 py-3 font-mono text-sm text-paper">{a.composite_score}</td>
                <td className={`px-4 py-3 text-xs font-sans font-semibold tracking-widest ${BAND_STYLES[a.risk_band]}`}>
                  {a.risk_band.toUpperCase()}
                </td>
                <td className="px-4 py-3 font-mono text-xs text-paper/40">
                  {new Date(a.created_at).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      )}
    </motion.div>
  )
}
