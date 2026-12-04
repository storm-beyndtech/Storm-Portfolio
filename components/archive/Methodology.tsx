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
      <SectionHead index="D" title="How the systems are built" id="method-title" />
      <div className="ar-method">
        {methodology.map((entry) => (
          <article key={entry.id} className="ar-method-entry" aria-labelledby={`method-${entry.id}`}>
            <h3 id={`method-${entry.id}`}>{entry.name}</h3>
            <dl>
              <div className="ar-method-row ar-method-problem">
                <dt className="ar-mono ar-muted">Problem</dt>
                <dd><p>{entry.problem}</p></dd>
              </div>
              {dimensions.map(({ key, label }) => {
                const items = entry[key]
                if (!items.length) return null
                return (
                  <div key={key} className="ar-method-row">
                    <dt className="ar-mono ar-muted">{label}</dt>
                    <dd>
                      <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
                    </dd>
                  </div>
                )
              })}
            </dl>
          </article>
        ))}
      </div>
    </section>
  )
}
