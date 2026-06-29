import { useState, useEffect, useRef } from 'react'

export default function useCountUp(target, duration = 800, enabled = true) {
  const [value, setValue] = useState(0)
  const firedRef = useRef(false)

  useEffect(() => {
    if (!enabled || firedRef.current) return
    firedRef.current = true

    let startTime = null
    const start = 0

    const ease = (t) => 1 - Math.pow(1 - t, 3)

    const tick = (timestamp) => {
      if (!startTime) startTime = timestamp
      const elapsed = timestamp - startTime
      const progress = Math.min(elapsed / duration, 1)
      setValue(Math.round(start + (target - start) * ease(progress)))
      if (progress < 1) requestAnimationFrame(tick)
    }

    requestAnimationFrame(tick)
  }, [target, duration, enabled])

  return value
}
