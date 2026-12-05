import { methodology, type Methodology as Entry } from "@/content/archive"
import SectionHead from "./SectionHead"

const dimensions: ReadonlyArray<{ key: keyof Omit<Entry, "id" | "name" | "problem">; label: string }> = [
  { key: "architecture", label: "Architecture" },
  { key: "tradeOffs", label: "Trade-offs" },
  { key: "failureModes", label: "Failure modes" },
  { key: "verification", label: "Verification" },
  { key: "limitations", label: "Limitations" },
  { key: "implementation", label: "What I built" },
]

export default function Methodology() {
  return (
    <section className="ar-section" id="method" aria-labelledby="method-title">
      <SectionHead title="How the systems are built" id="method-title" />
      <div className="ar-method">
        {methodology.map((entry) => {
          const panels = dimensions.filter(({ key }) => entry[key].length > 0)
          const count = panels.length + 1
          return (
            <article key={entry.id} className="ar-method-entry" aria-labelledby={`method-${entry.id}`}>
              <h3 id={`method-${entry.id}`}>{entry.name}</h3>
              <div className="ar-method-panels" style={{ ["--n" as string]: count }}>
                <section className="ar-panel is-first ar-reveal" aria-label={`${entry.name}: problem`}>
                  <p className="ar-mono ar-panel-label"><span>01</span> Problem</p>
                  <p className="ar-panel-text">{entry.problem}</p>
                </section>
                {panels.map(({ key, label }, i) => (
                  <section key={key} className="ar-panel ar-reveal" aria-label={`${entry.name}: ${label.toLowerCase()}`}>
                    <p className="ar-mono ar-panel-label"><span>{String(i + 2).padStart(2, "0")}</span> {label}</p>
                    <ul>{entry[key].map((item) => <li key={item}>{item}</li>)}</ul>
                  </section>
                ))}
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
