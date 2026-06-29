import { motion } from 'framer-motion'

const CONFIG = {
  Green: { bg: 'bg-band-green/10', border: 'border-band-green/40', text: 'text-band-green' },
  Amber: { bg: 'bg-band-amber/10', border: 'border-band-amber/40', text: 'text-[#B87333]' },
  Red: { bg: 'bg-band-red/10', border: 'border-band-red/40', text: 'text-band-red' },
}

export default function RiskBadge({ band, delay = 1.2 }) {
  const cfg = CONFIG[band] || CONFIG.Red
  return (
    <motion.span
      initial={{ scale: 0.85, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay, duration: 0.2, ease: 'easeOut' }}
      className={`inline-flex items-center px-3 py-1 border rounded-card text-xs font-sans font-semibold tracking-widest uppercase ${cfg.bg} ${cfg.border} ${cfg.text}`}
    >
      {band} Band
    </motion.span>
  )
}
