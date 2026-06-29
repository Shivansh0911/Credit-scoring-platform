import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import StatCard from '../components/dashboard/StatCard'
import ScoreDistributionChart from '../components/dashboard/ScoreDistributionChart'
import RecentScoresTable from '../components/dashboard/RecentScoresTable'
import { getDashboardStats, listApplicants } from '../api/client'
import useStore from '../store/useStore'

export default function Dashboard() {
  const [stats, setStats] = useState(null)
  const [applicants, setApplicants] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    const load = async () => {
      try {
        const [statsRes, appsRes] = await Promise.all([
          getDashboardStats(),
          listApplicants(0, 20),
        ])
        setStats(statsRes.data)
        setApplicants(appsRes.data)
      } catch {
        // Server may not be running — show empty state
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const statCards = [
    { label: 'Total Applicants', value: stats?.total_applicants ?? 0 },
    { label: 'Average Score', value: stats?.average_score ?? 0 },
    { label: 'Green Band', value: stats?.green_band_percent ?? 0, isPercent: true },
    { label: 'Red Band', value: stats?.red_band_percent ?? 0, isPercent: true },
  ]

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-serif text-3xl text-paper tracking-tight">Dashboard</h1>
          <p className="mt-1 text-sm font-sans text-paper/50">
            Portfolio overview — credit risk at a glance
          </p>
        </div>
        <button onClick={() => navigate('/score')} className="btn-primary">
          Score Applicant
        </button>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {statCards.map((s, i) => (
          <StatCard key={s.label} {...s} index={i} />
        ))}
      </div>

      {/* Charts + table */}
      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-5">
          <ScoreDistributionChart data={stats?.score_distribution ?? []} />
        </div>
        <div className="col-span-7">
          <RecentScoresTable applicants={applicants} />
        </div>
      </div>
    </div>
  )
}
