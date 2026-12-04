// Structural diagrams of the Hall's behaviour, drawn from the Seametry README
// and the signed devnet transcript. Quantities are symbolic.

function Box({ x, y, w, h, label, sub, strong }: { x: number; y: number; w: number; h: number; label: string; sub?: string; strong?: boolean }) {
  return (
    <g className={strong ? "ar-d-box is-strong" : "ar-d-box"}>
      <rect x={x} y={y} width={w} height={h} />
      <text x={x + 10} y={y + (sub ? 20 : h / 2 + 4)}>{label}</text>
      {sub ? <text className="ar-d-sub" x={x + 10} y={y + 36}>{sub}</text> : null}
    </g>
  )
}

function Arrow({ x1, y1, x2, y2, blocked }: { x1: number; y1: number; x2: number; y2: number; blocked?: boolean }) {
  return <line className={blocked ? "ar-d-line is-blocked" : "ar-d-line"} x1={x1} y1={y1} x2={x2} y2={y2} markerEnd={blocked ? undefined : "url(#ar-arrow)"} />
}

function Defs() {
  return (
    <defs>
      <marker id="ar-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M0 0 8 4 0 8" fill="none" stroke="currentColor" strokeWidth="1" />
      </marker>
    </defs>
  )
}

export function IssuanceDiagram() {
  return (
    <svg className="ar-d" viewBox="0 0 320 200" role="img" aria-label="Constituents A and B in formula quantities go into the Hall, which strikes basket shares.">
      <Defs />
      <Box x={4} y={30} w={80} h={46} label="Stock A" sub="formula qty" />
      <Box x={4} y={124} w={80} h={46} label="Stock B" sub="formula qty" />
      <Arrow x1={84} y1={53} x2={114} y2={86} />
      <Arrow x1={84} y1={147} x2={114} y2={114} />
      <Box x={116} y={70} w={116} h={60} label="Hall" sub="no key · no price" strong />
      <Arrow x1={232} y1={100} x2={246} y2={100} />
      <Box x={248} y={76} w={68} h={48} label="Shares" sub="strike" />
    </svg>
  )
}

export function ControlsDiagram() {
  const rows = [
    { label: "Freeze authority", state: "decoded" },
    { label: "Pause", state: "decoded" },
    { label: "Permanent delegate", state: "decoded" },
    { label: "Transfer fee", state: "refused" },
    { label: "Default frozen", state: "refused" },
  ]
  return (
    <svg className="ar-d" viewBox="0 0 320 200" role="img" aria-label="A Token-2022 mint is decoded for issuer powers. Transfer fee or default-frozen constituents are refused at founding.">
      <Box x={8} y={76} w={78} h={48} label="Mint" sub="Token-2022" />
      <line className="ar-d-line" x1={86} y1={100} x2={110} y2={100} />
      <line className="ar-d-line" x1={110} y1={26} x2={110} y2={174} />
      {rows.map((row, i) => {
        const y = 26 + i * 37
        return (
          <g key={row.label}>
            <line className="ar-d-line" x1={110} y1={y} x2={124} y2={y} />
            <text className="ar-d-text" x={130} y={y + 4}>{row.label}</text>
            <text className={row.state === "refused" ? "ar-d-flag is-risk" : "ar-d-flag"} x={312} y={y + 4} textAnchor="end">{row.state}</text>
          </g>
        )
      })}
    </svg>
  )
}

export function RedemptionDiagram() {
  return (
    <svg className="ar-d" viewBox="0 0 320 200" role="img" aria-label="A melt turns shares into a claim on each constituent. A frozen constituent's claim waits while the other withdraws.">
      <Defs />
      <Box x={8} y={76} w={72} h={48} label="Shares" sub="melt" />
      <Arrow x1={80} y1={92} x2={118} y2={53} />
      <Arrow x1={80} y1={108} x2={118} y2={147} />
      <Box x={120} y={30} w={86} h={46} label="Claim B" />
      <Box x={120} y={124} w={86} h={46} label="Claim A" />
      <Arrow x1={206} y1={53} x2={238} y2={53} />
      <text className="ar-d-text" x={244} y={57}>delivered</text>
      <Arrow x1={206} y1={147} x2={238} y2={147} blocked />
      <text className="ar-d-flag is-risk" x={244} y={144}>held</text>
      <text className="ar-d-sub" x={244} y={160}>issuer freeze</text>
    </svg>
  )
}
