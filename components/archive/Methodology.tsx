import { methodology } from "@/content/archive"
import SectionHead from "./SectionHead"

export default function Methodology() {
  return (
    <section className="ar-section" id="method" aria-labelledby="method-title">
      <SectionHead
        title="Method"
        id="method-title"
        note="How they are built, and where they stop. Mechanism, evidence and the limit that changes how to read the result."
      />
      <div className="ar-method">
        {methodology.map((entry) => (
          <article key={entry.id} className="ar-method-entry" aria-labelledby={`method-${entry.id}`}>
            <header className="ar-method-head">
              <h3 id={`method-${entry.id}`}>{entry.name}</h3>
              <p className="ar-method-scope">{entry.implementation.join(" ")}</p>
            </header>
            <div className="ar-method-body">
              <div className="ar-method-steps">
                <section className="ar-method-step">
                  <p className="ar-mono ar-method-step-label"><span>01</span> Problem</p>
                  <p className="ar-method-problem">{entry.problem}</p>
                </section>
                <section className="ar-method-step">
                  <p className="ar-mono ar-method-step-label"><span>02</span> Mechanism</p>
                  <ul>
                    {entry.architecture.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </section>
                <section className="ar-method-step">
                  <p className="ar-mono ar-method-step-label"><span>03</span> Evidence</p>
                  <ul>
                    {entry.verification.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </section>
              </div>
              <aside className="ar-method-limit" aria-label={`${entry.name}: limit`}>
                <p className="ar-mono">Limit</p>
                <p className="ar-method-limit-text">{entry.limitations[0]}</p>
              </aside>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
