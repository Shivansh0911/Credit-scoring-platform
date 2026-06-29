import { useState, useEffect } from 'react'

export default function useCountUp(target, duration = 800, enabled = true) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!enabled) return

    let startTime = null
    let rafId

    const ease = (t) => 1 - Math.pow(1 - t, 3)

    const tick = (timestamp) => {
      if (!startTime) startTime = timestamp
      const elapsed = timestamp - startTime
      const progress = Math.min(elapsed / duration, 1)
      setValue(Math.round(target * ease(progress)))
      if (progress < 1) rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [target, duration, enabled])

  return value
}
