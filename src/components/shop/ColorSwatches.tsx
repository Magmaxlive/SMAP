'use client'

import { getSwatchStyle } from '@/lib/shopify/colors'
import type { ColorOption } from '@/lib/shopify/types'

type Props = {
  colors: ColorOption[]
  selected: string | null
  isAvailable: (color: string) => boolean
  onSelect: (color: string) => void
}

const ColorSwatches = ({ colors, selected, isAvailable, onSelect }: Props) => {
  // A single colour (or "Default Title" products) needs no picker
  if (colors.length <= 1) return null

  return (
    <div className="flex flex-col gap-3">
      <span className="text-xs uppercase tracking-wider font-semibold text-muted">
        Colour <span className="text-ink normal-case tracking-normal font-medium ml-1">{selected}</span>
      </span>

      <div className="flex flex-wrap gap-3">
        {colors.map((c) => {
          const available = isAvailable(c.name)
          const active = c.name === selected
          return (
            <button
              key={c.name}
              type="button"
              onClick={() => onSelect(c.name)}
              disabled={!available}
              aria-label={available ? c.name : `${c.name} (sold out)`}
              aria-pressed={active}
              title={available ? c.name : `${c.name}, sold out`}
              className={`relative w-9 h-9 rounded-full border border-line cursor-pointer transition-shadow disabled:cursor-not-allowed disabled:opacity-50 ring-offset-2 ring-offset-paper ${
                active ? 'ring-2 ring-ink' : 'hover:ring-1 hover:ring-muted'
              }`}
              style={getSwatchStyle(c)}
            >
              {/* strike-through for sold-out colours */}
              {!available && (
                <span aria-hidden className="absolute inset-0 flex items-center justify-center">
                  <span className="block w-full h-px bg-ink rotate-45" />
                </span>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default ColorSwatches
