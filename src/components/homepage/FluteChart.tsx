import React from 'react'

type Flute = {
    letter : string
    thickness : number   // board thickness in mm
    waves : number       // how many waves across the row (smaller flutes = tighter waves)
    tooltip : string
}

const flutes : Flute[] = [
    { letter : 'A', thickness : 4.8, waves : 20 ,tooltip : 'Thickest. cushioning' },
    { letter : 'C', thickness : 4.0, waves : 23 ,tooltip : 'All-round strength'},
    { letter : 'B', thickness : 3.0, waves : 26 ,tooltip : 'Crush resistant'},
    { letter : 'E', thickness : 1.5, waves : 32 ,tooltip : 'Fine print surface'},
    { letter : 'F', thickness : 0.8, waves : 42 ,tooltip : 'Micro flute'},
]

// Drawing area of each row (SVG units)
const WIDTH = 600
const HEIGHT = 40
const MID = HEIGHT / 2
const SCALE = 6.25   // 4.8 mm → 30 units between the liners
const OVERHANG = 30  // the wave runs a little past the end of the liners
const WAVE_FILL = 0.6 // wave height as a share of the space between the liners (1 = touching)

// Builds a smooth wave out of quadratic curves, one curve per half wave
const wavePath = (waves : number, amplitude : number) => {
    const half = WIDTH / (waves * 2)
    const halves = waves * 2 + Math.round(OVERHANG / half)
    let d = `M0 ${MID}`
    for (let i = 0; i < halves; i++) {
        const peak = i % 2 === 0 ? MID - amplitude * 2 : MID + amplitude * 2
        d += ` Q${half * i + half / 2} ${peak} ${half * (i + 1)} ${MID}`
    }
    return d
}

const FluteChart = () => {
  return (
    <div className='flex flex-col border-t border-paper/15'>
        {flutes.map((f) => {
            const gap = f.thickness * SCALE
            const top = MID - gap / 2
            const bottom = MID + gap / 2
            // the wave fills ~60% of the gap, leaving space above and below it
            const amplitude = (gap / 2) * WAVE_FILL

            return (
                <div key={f.letter} className="grid grid-cols-[2rem_1fr_auto] sm:grid-cols-[3rem_1fr_auto] items-center gap-x-4 py-3.5 border-b border-paper/15 cursor-pointer" title={f.tooltip}>
                    <span className="font-display font-bold text-2xl text-paper">{f.letter}</span>

                    <svg
                        viewBox={`0 0 ${WIDTH + OVERHANG + 5} ${HEIGHT}`}
                        preserveAspectRatio="none"
                        className="w-full h-10"
                        role="img"
                        aria-label={`${f.letter} flute, about ${f.thickness} mm thick`}
                    >
                        {/* liners */}
                        <line x1="0" x2={WIDTH} y1={top} y2={top} vectorEffect="non-scaling-stroke" className="stroke-paper/40" strokeWidth="1" />
                        <line x1="0" x2={WIDTH} y1={bottom} y2={bottom} vectorEffect="non-scaling-stroke" className="stroke-paper/40" strokeWidth="1" />
                        {/* flute */}
                        <path d={wavePath(f.waves, amplitude)} fill="none" vectorEffect="non-scaling-stroke" className="stroke-kraft" strokeWidth="1.5" />
                    </svg>

                    <span className="text-xs text-paper-2/70 whitespace-nowrap">&asymp; {f.thickness.toFixed(1)} mm</span>
                </div>
            )
        })}
    </div>
  )
}

export default FluteChart
