interface Axis {
    label: string
    value: number | null
}

interface Props {
    axes: Axis[]
}

const WIDTH = 460
const HEIGHT = 300
const CX = WIDTH / 2
const CY = HEIGHT / 2
const RADIUS = 90
const LABEL_GAPS = 16
const RINGS = [0.25, 0.5, 0.75, 1]

export function RadarChart({ axes }: Props) {
    const angle = (i: number) => -Math.PI / 2 + (2 * Math.PI * i) / axes.length
    const at = (i: number, r: number) => ({ x: CX + r * Math.cos(angle(i)), y: CY + r * Math.sin(angle(i)) })
    const points = (radius: (i: number) => number) => axes.map((_, i) => at(i, radius(i))).map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')

    return (
        <svg
            className="radar"
            viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
            role="img"
        >
            {RINGS.map(f => <polygon key={f} className="radar-grid" points={points(() => RADIUS * f)}></polygon>)}
            {axes.map((_, i) => {
                const end = at(i, RADIUS)
                return <line key={i} className="radar-spoke" x1={CX} y1={CY} x2={end.x} y2={end.y}></line>
            })}
            <polygon className="radar-shape" points={points(i => (RADIUS * (axes[i].value ?? 0)) / 100)}></polygon>
            {axes.map((a, i) => {
                const p = at(i, (RADIUS * (a.value ?? 0)) / 100)
                return <circle key={i} className="radar-dot" cx={p.x} cy={p.y} r={3}></circle>
            })}
            {axes.map((a, i) => {
                const p = at(i, RADIUS + LABEL_GAPS)
                const side = Math.cos(angle(i))
                const above = Math.sin(angle(i))
                return (
                    <text key={i} x={p.x} y={p.y + (above < -0.5 ? -2 : above > 0.5 ? 12 : 5)} textAnchor={side > 0.3 ? "start" : side < -0.3 ? "end" : "middle"}>
                        <tspan className="radar-label">{a.label}</tspan>
                        <tspan className="radar-value" dx={5}>{a.value ?? '-'}</tspan>
                    </text>
                )
            })}
        </svg>
    )
}