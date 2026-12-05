import { capabilities } from "@/content/archive"

export default function Capabilities() {
  return (
    <section className="ar-section ar-capabilities-section" id="capabilities" aria-labelledby="capabilities-title">
      <div className="ar-grid ar-cap-split">
        <header className="ar-cap-head">
          <h2 id="capabilities-title">Capabilities</h2>
          <p className="ar-mono ar-muted">{capabilities.length} areas, with the tools used in each.</p>
        </header>
        <dl className="ar-capabilities">
          {capabilities.map((item, i) => (
            <div key={item.domain} className="ar-reveal">
              <dt><span className="ar-mono ar-muted">{String(i + 1).padStart(2, "0")}</span>{item.domain}</dt>
              <dd className="ar-cap-detail">{item.detail}</dd>
              <dd className="ar-mono ar-muted ar-cap-tools">{item.tools}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
