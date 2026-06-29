import { useState } from 'react'

export default function FormField({ label, error, children, hint }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && <label className="label">{label}</label>}
      {children}
      {hint && !error && <p className="text-xs font-sans text-paper/40">{hint}</p>}
      {error && <p className="text-xs font-sans text-vermillion">{error}</p>}
    </div>
  )
}

export function Input({ className = '', ...props }) {
  const [focused, setFocused] = useState(false)
  return (
    <input
      {...props}
      onFocus={(e) => { setFocused(true); props.onFocus?.(e) }}
      onBlur={(e) => { setFocused(false); props.onBlur?.(e) }}
      className={`w-full bg-ink border rounded-card px-3 py-2.5 text-sm font-sans text-paper
        placeholder-paper/30 outline-none transition-colors duration-150
        ${focused ? 'border-vermillion' : 'border-ruling hover:border-paper/30'}
        ${className}`}
    />
  )
}

export function Select({ className = '', children, ...props }) {
  const [focused, setFocused] = useState(false)
  return (
    <select
      {...props}
      onFocus={(e) => { setFocused(true); props.onFocus?.(e) }}
      onBlur={(e) => { setFocused(false); props.onBlur?.(e) }}
      className={`w-full bg-ink border rounded-card px-3 py-2.5 text-sm font-sans text-paper
        outline-none transition-colors duration-150 cursor-pointer
        ${focused ? 'border-vermillion' : 'border-ruling hover:border-paper/30'}
        ${className}`}
    >
      {children}
    </select>
  )
}
