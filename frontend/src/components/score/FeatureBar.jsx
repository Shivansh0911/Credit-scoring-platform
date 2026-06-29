import { motion } from 'framer-motion'

export default function FeatureBar({ feature, delay = 0 }) {
  const isPositive = feature.direction === 'positive'
  const barColor = isPositive ? '#4A7C59' : '#8B1A1A'
  const width = Math.min(feature.value * 5, 100)

  return (
    <div className="flex items-center gap-3 py-1.5">
      <span className="text-sm font-sans text-paper/70 w-44 flex-shrink-0 truncate">
        {feature.label}
      </span>

      <div className="flex-1 relative h-1.5 bg-ruling rounded-full overflow-hidden">
        <motion.div
          className="absolute top-0 h-full rounded-full"
          style={{ backgroundColor: barColor, left: isPositive ? 0 : 'auto', right: isPositive ? 'auto' : 0 }}
          initial={{ width: 0 }}
          animate={{ width: `${width}%` }}
          transition={{ delay, duration: 0.5, ease: 'easeOut' }}
        />
      </div>

      <motion.span
        className={`text-xs font-mono w-10 text-right flex-shrink-0 ${isPositive ? 'text-sap' : 'text-band-red'}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: delay + 0.1, duration: 0.2 }}
      >
        {isPositive ? '+' : '-'}{feature.value.toFixed(1)}
      </motion.span>
    </div>
  )
}
