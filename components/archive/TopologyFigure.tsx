// Illustrative wallet-funding topology. Hand-drawn coordinates, not case data.
const nodes = [
  { id: "f", x: 40, y: 150, r: 5 },
  { id: "a", x: 130, y: 70, r: 3.5 },
  { id: "b", x: 140, y: 150, r: 3.5 },
  { id: "c", x: 125, y: 235, r: 3.5 },
  { id: "d", x: 230, y: 40, r: 2.5 },
  { id: "e", x: 245, y: 100, r: 2.5 },
  { id: "g", x: 240, y: 160, r: 2.5 },
  { id: "h", x: 250, y: 215, r: 2.5 },
  { id: "i", x: 235, y: 265, r: 2.5 },
  { id: "t", x: 340, y: 150, r: 6 },
] as const

const edges: ReadonlyArray<readonly [string, string]> = [
  ["f", "a"], ["f", "b"], ["f", "c"],
  ["a", "d"], ["a", "e"], ["b", "g"], ["c", "h"], ["c", "i"],
  ["d", "t"], ["e", "t"], ["g", "t"], ["h", "t"], ["i", "t"],
]

const byId = Object.fromEntries(nodes.map((n) => [n.id, n]))

export default function TopologyFigure({ variant = "large" }: { variant?: "small" | "large" }) {
  return (
    <svg
      className={`ar-topology ar-topology-${variant}`}
      viewBox="0 0 380 300"
      role="img"
      aria-label="Schematic of one funding wallet splitting into intermediate wallets that converge on a token. Illustrative only."
    >
      <g className="ar-topology-grid" aria-hidden="true">
        {Array.from({ length: 9 }, (_, i) => (
          <line key={`v${i}`} x1={i * 47.5} y1="0" x2={i * 47.5} y2="300" />
        ))}
        {Array.from({ length: 7 }, (_, i) => (
          <line key={`h${i}`} x1="0" y1={i * 50} x2="380" y2={i * 50} />
        ))}
      </g>
      <g className="ar-topology-edges">
        {edges.map(([from, to], i) => {
          const a = byId[from]
          const b = byId[to]
          return <line key={`${from}${to}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} style={{ animationDelay: `${i * 60}ms` }} pathLength={1} />
        })}
      </g>
      <g className="ar-topology-nodes">
        {nodes.map((n) => (
          <circle key={n.id} cx={n.x} cy={n.y} r={n.r} className={n.id === "f" ? "is-source" : n.id === "t" ? "is-target" : undefined} />
        ))}
      </g>
      <g className="ar-topology-labels" aria-hidden="true">
        <text x="40" y="178" textAnchor="middle">funder</text>
        <text x="340" y="180" textAnchor="middle">token</text>
      </g>
    </svg>
  )
}
