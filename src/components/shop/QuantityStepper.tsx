'use client'

import { Minus, Plus } from 'lucide-react'

type Props = {
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number | null // null = no limit
  disabled?: boolean
  size?: 'sm' | 'md'
}

const QuantityStepper = ({ value, onChange, min = 1, max = null, disabled = false, size = 'md' }: Props) => {
  const btn = `flex items-center justify-center ${size === 'sm' ? 'w-8 h-8' : 'w-11 h-11'} cursor-pointer hover:bg-paper-2 disabled:opacity-30 disabled:cursor-not-allowed`
  return (
    <div className="inline-flex items-center border border-ink rounded-full w-fit">
      <button
        type="button"
        className={`${btn} rounded-l-full`}
        onClick={() => onChange(value - 1)}
        disabled={disabled || value <= min}
        aria-label="Decrease quantity"
      >
        <Minus size={size === 'sm' ? 14 : 16} />
      </button>
      <span className={`min-w-8 text-center font-medium tabular-nums ${size === 'sm' ? 'text-sm' : ''}`} aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        className={`${btn} rounded-r-full`}
        onClick={() => onChange(value + 1)}
        disabled={disabled || (max !== null && value >= max)}
        aria-label="Increase quantity"
      >
        <Plus size={size === 'sm' ? 14 : 16} />
      </button>
    </div>
  )
}

export default QuantityStepper
