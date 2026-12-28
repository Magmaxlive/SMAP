import React from 'react'

const content = {
    title : 'Honeycomb board',
    description : 'Hexagonal paper cells, first developed for aircraft. The most stiffness for the least weight, plus some heat and sound insulation. We use it for anything you sit on.'
}

// Flat-top hexagon grid. One pattern tile = one hexagon + the edge joining it to the next column.
const R = 8                      // hexagon radius
const TILE_W = R * 3
const TILE_H = Math.sqrt(3) * R
const tilePath = [
    `M0 ${TILE_H / 2}`,
    `L${R / 2} 0`,
    `L${R * 1.5} 0`,
    `L${R * 2} ${TILE_H / 2}`,
    `L${R * 1.5} ${TILE_H}`,
    `L${R / 2} ${TILE_H}`,
    'Z',
    `M${R * 2} ${TILE_H / 2}`,
    `L${R * 3} ${TILE_H / 2}`,
].join(' ')

const HoneycombIcon = () => (
    <svg viewBox="0 0 96 96" className="w-20 h-20 sm:w-24 sm:h-24 shrink-0" aria-hidden>
        <defs>
            <pattern id="honeycomb-pattern" width={TILE_W} height={TILE_H} patternUnits="userSpaceOnUse">
                <path d={tilePath} fill="none" className="stroke-kraft" strokeWidth="1" />
            </pattern>
        </defs>
        <rect width="96" height="96" fill="url(#honeycomb-pattern)" />
    </svg>
)

const HoneycombCard = () => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-6 border border-paper/20 p-6">
        <HoneycombIcon />

        <div className="flex flex-col gap-2">
            <h3 className="font-semibold text-sm uppercase tracking-widest text-paper-2/70">{content.title}</h3>
            <p className="text-paper-2/85 max-w-md">{content.description}</p>
        </div>
    </div>
  )
}

export default HoneycombCard
