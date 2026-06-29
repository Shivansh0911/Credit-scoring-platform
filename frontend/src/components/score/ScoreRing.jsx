import { useEffect, useState } from 'react'
import { animate } from 'framer-motion'

const RADIUS = 112
const STROKE_WIDTH = 16
const CX = 130
const CY = 130
const circumference = 2 * Math.PI * RADIUS
const arcLength = (300 / 360) * circumference
const redLength = (499 / 1000) * arcLength
const amberLength = (250 / 1000) * arcLength
const greenLength = (251 / 1000) * arcLength
const ROTATION = 120

function getDash(amount, start) {
  if (amount <= 0) return { dasharray: `0 ${circumference}`, dashoffset: 0 }
  return {
    dasharray: `${amount} ${circumference - amount}`,
    dashoffset: start === 0 ? 0 : circumference - start,
  }
}

export default function ScoreRing({ score = 0, loading = false }) {
  const [displayScore, setDisplayScore] = useState(0)
  const [showBand, setShowBand] = useState(false)

  useEffect(() => {
    if (loading) {
      setDisplayScore(0)
      setShowBand(false)
      return
    }

    setShowBand(false)

    const controls = animate(0, score, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplayScore(Math.round(v)),
      onComplete: () => setShowBand(true),
    })

    return () => {
      controls.stop()
      setShowBand(false)
    }
  }, [score, loading])

  const totalFill = (displayScore / 1000) * arcLength
  const redFill = Math.min(totalFill, redLength)
  const amberFill = Math.max(0, Math.min(totalFill - redLength, amberLength))
  const greenFill = Math.max(0, Math.min(totalFill - redLength - amberLength, greenLength))

  const redDash = getDash(redFill, 0)
  const amberDash = getDash(amberFill, redLength)
  const greenDash = getDash(greenFill, redLength + amberLength)

  const band =
    displayScore >= 750 ? 'GREEN' : displayScore >= 500 ? 'AMBER' : displayScore > 0 ? 'RED' : ''
  const bandColor =
    displayScore >= 750 ? '#4A7C59' : displayScore >= 500 ? '#B87333' : '#8B1A1A'

  const sharedCircleProps = {
    cx: CX,
    cy: CY,
    r: RADIUS,
    fill: 'none',
    strokeWidth: STROKE_WIDTH,
    strokeLinecap: 'round',
    style: { transform: `rotate(${ROTATION}deg)`, transformOrigin: `${CX}px ${CY}px` },
  }

  return (
    <div className="flex flex-col items-center">
      <svg
        width="260"
        height="260"
        viewBox="0 0 260 260"
        className="overflow-visible"
      >
        {/* Background track arc */}
        <circle
          {...sharedCircleProps}
          stroke="#2A2A4A"
          strokeDasharray={`${arcLength} ${circumference - arcLength}`}
          strokeDashoffset={0}
        />

        {loading ? (
          /* Spinner: a small vermillion arc rotating around the full track */
          <circle
            {...sharedCircleProps}
            stroke="#C1440E"
            strokeDasharray={`${arcLength * 0.08} ${circumference - arcLength * 0.08}`}
            strokeDashoffset={0}
            style={{
              ...sharedCircleProps.style,
              animation: 'dhanmitr-spin 1.2s linear infinite',
            }}
          />
        ) : (
          <>
            <circle
              {...sharedCircleProps}
              stroke="#8B1A1A"
              strokeDasharray={redDash.dasharray}
              strokeDashoffset={redDash.dashoffset}
            />
            <circle
              {...sharedCircleProps}
              stroke="#B87333"
              strokeDasharray={amberDash.dasharray}
              strokeDashoffset={amberDash.dashoffset}
            />
            <circle
              {...sharedCircleProps}
              stroke="#4A7C59"
              strokeDasharray={greenDash.dasharray}
              strokeDashoffset={greenDash.dashoffset}
            />
          </>
        )}

        {/* Score number — always visible when not loading */}
        {!loading && (
          <text
            x={CX}
            y={CY + 20}
            textAnchor="middle"
            fontFamily='"DM Serif Display", serif'
            fontSize="72"
            fill="#E8E0D0"
            letterSpacing="-2"
          >
            {displayScore}
          </text>
        )}

        {/* Band label — fades in only when animation completes (per spec §1) */}
        {!loading && band && (
          <text
            x={CX}
            y={CY + 50}
            textAnchor="middle"
            fontFamily='"IBM Plex Sans", sans-serif'
            fontWeight="600"
            fontSize="11"
            fill={bandColor}
            letterSpacing="4"
            style={{
              opacity: showBand ? 1 : 0,
              transition: 'opacity 200ms ease-out',
            }}
          >
            {band}
          </text>
        )}

        {/* Loading state: dots */}
        {loading && (
          <text
            x={CX}
            y={CY + 8}
            textAnchor="middle"
            fontFamily='"IBM Plex Mono", monospace'
            fontSize="18"
            fill="#E8E0D0"
            opacity="0.6"
          >
            · · ·
          </text>
        )}
      </svg>

      <style>{`
        @keyframes dhanmitr-spin {
          from { transform: rotate(${ROTATION}deg); transform-origin: ${CX}px ${CY}px; }
          to   { transform: rotate(${ROTATION + 360}deg); transform-origin: ${CX}px ${CY}px; }
        }
      `}</style>
    </div>
  )
}
