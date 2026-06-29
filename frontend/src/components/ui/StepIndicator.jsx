import { motion, AnimatePresence } from 'framer-motion'

const STEPS = [
  { label: 'Repayment History', num: 1 },
  { label: 'Alternative Data', num: 2 },
  { label: 'Loan Request', num: 3 },
]

export default function StepIndicator({ current }) {
  return (
    <div className="flex items-center gap-0 mb-8">
      {STEPS.map((step, i) => {
        const isComplete = step.num < current
        const isActive = step.num === current
        return (
          <div key={step.num} className="flex items-center">
            <div className="flex items-center gap-2">
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-mono transition-colors duration-300
                  ${isComplete ? 'bg-sap text-paper' : isActive ? 'bg-vermillion text-paper' : 'bg-ruling text-paper/40'}`}
              >
                {isComplete ? '✓' : step.num}
              </div>
              <AnimatePresence mode="wait">
                {isActive && (
                  <motion.span
                    key={step.label}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.24, ease: 'easeOut' }}
                    className="text-sm font-sans text-paper whitespace-nowrap"
                  >
                    {step.label}
                  </motion.span>
                )}
              </AnimatePresence>
            </div>

            {i < STEPS.length - 1 && (
              <div className="mx-3 flex items-center w-8">
                <div className="h-px bg-ruling flex-1 relative overflow-hidden">
                  <motion.div
                    className="absolute inset-0 bg-vermillion origin-left"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: current > step.num ? 1 : 0 }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                  />
                </div>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
