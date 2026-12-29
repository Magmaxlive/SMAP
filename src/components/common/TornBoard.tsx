// A corrugated board cross-section (liner, flute, liner) torn in two.
// Same visual language as the FluteChart in the material section.

const W = 400
const H = 60
const TOP = 16          // top liner
const BOTTOM = 44       // bottom liner
const MID = (TOP + BOTTOM) / 2
const WAVES = 14

// Smooth flute wave built from quadratic curves, one per half wave
const wavePath = () => {
    const half = W / (WAVES * 2)
    const amp = (BOTTOM - TOP) / 2 - 2
    let d = `M0 ${MID}`
    for (let i = 0; i < WAVES * 2; i++) {
        const peak = i % 2 === 0 ? MID - amp * 2 : MID + amp * 2
        d += ` Q${half * i + half / 2} ${peak} ${half * (i + 1)} ${MID}`
    }
    return d
}

// Jagged tear line down the middle of the board (shared by both halves)
const tear = '200,0 192,10 203,19 189,28 201,37 191,47 198,60'

const Board = () => (
    <>
        <rect x="0" y={TOP} width={W} height={BOTTOM - TOP} className="fill-paper-2" />
        <path d={wavePath()} fill="none" className="stroke-kraft" strokeWidth="2" />
        <rect x="0" y={TOP - 2} width={W} height="3" className="fill-ink" />
        <rect x="0" y={BOTTOM - 1} width={W} height="3" className="fill-ink" />
    </>
)

const TornBoard = ({ className = '' }: { className?: string }) => {
  return (
    <svg viewBox={`-20 -20 ${W + 60} ${H + 40}`} className={className} aria-hidden>
        <defs>
            <clipPath id="torn-left">
                <polygon points={`0,0 ${tear} 0,${H}`} />
            </clipPath>
            <clipPath id="torn-right">
                <polygon points={`${tear} ${W},${H} ${W},0`} />
            </clipPath>
        </defs>

        <g clipPath="url(#torn-left)" transform={`rotate(-4 200 ${MID})`}>
            <Board />
        </g>

        <g transform={`translate(22 6) rotate(7 200 ${MID})`}>
            <g clipPath="url(#torn-right)">
                <Board />
            </g>
        </g>
    </svg>
  )
}

export default TornBoard
