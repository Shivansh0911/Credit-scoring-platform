import { motion } from 'framer-motion'
import useCountUp from '../../hooks/useCountUp'

export default function StatCard({ label, value, unit = '', index = 0, isPercent = false }) {
  const numericValue = parseFloat(value) || 0
  const animated = useCountUp(Math.round(numericValue), 800, true)

  return (
    <motion.div
      className="card p-5"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04, duration: 0.32, ease: 'easeOut' }}
    >
      <p className="label mb-3">{label}</p>
      <div className="flex items-baseline gap-1">
        <span className="font-serif text-3xl text-paper tracking-tight">
          {unit === '₹' ? `${unit}${animated.toLocaleString()}` : animated.toLocaleString()}
        </span>
        {isPercent && (
          <span className="font-mono text-sm text-paper/50">%</span>
        )}
      </div>
    </motion.div>
  )
}
