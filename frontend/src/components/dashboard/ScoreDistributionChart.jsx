import { BarChart, Bar, XAxis, YAxis, Tooltip, Cell, ResponsiveContainer } from 'recharts'
import { motion } from 'framer-motion'

const BAND_COLORS = {
  '0–199': '#8B1A1A',
  '200–399': '#8B1A1A',
  '400–599': '#B87333',
  '600–749': '#B87333',
  '750–899': '#4A7C59',
  '900–1000': '#4A7C59',
}

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="card px-3 py-2 text-sm font-sans">
      <p className="text-paper/60 text-xs mb-1">{label}</p>
      <p className="text-paper font-semibold">{payload[0].value} applicants</p>
    </div>
  )
}

export default function ScoreDistributionChart({ data = [] }) {
  return (
    <motion.div
      className="card p-5"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.32, ease: 'easeOut' }}
    >
      <h2 className="text-sm font-sans font-semibold text-paper mb-4">Score Distribution</h2>
      <ResponsiveContainer width="100%" height={180}>
        <BarChart data={data} margin={{ top: 0, right: 0, bottom: 0, left: -20 }}>
          <XAxis
            dataKey="range"
            tick={{ fill: '#E8E0D0', opacity: 0.5, fontSize: 11, fontFamily: 'IBM Plex Mono' }}
            axisLine={{ stroke: '#2A2A4A' }}
            tickLine={false}
          />
          <YAxis
            allowDecimals={false}
            tick={{ fill: '#E8E0D0', opacity: 0.5, fontSize: 11, fontFamily: 'IBM Plex Mono' }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(42,42,74,0.5)' }} />
          <Bar dataKey="count" radius={[2, 2, 0, 0]} maxBarSize={40}>
            {data.map((entry) => (
              <Cell key={entry.range} fill={BAND_COLORS[entry.range] || '#4A7C59'} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </motion.div>
  )
}
