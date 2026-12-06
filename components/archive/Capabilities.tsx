import { capabilities } from "@/content/archive"
import SectionHead from "./SectionHead"

export default function Capabilities() {
  return (
    <section className="ar-section ar-capabilities-section" id="capabilities" aria-labelledby="capabilities-title">
      <SectionHead
        title="Capabilities"
        id="capabilities-title"
        note={`${capabilities.length} areas, with the tools used in each.`}
      />
      <dl className="ar-capabilities">
        {capabilities.map((item, i) => (
          <div key={item.domain} className="ar-reveal">
            <dt><span className="ar-mono ar-muted">{String(i + 1).padStart(2, "0")}</span>{item.domain}</dt>
            <dd className="ar-cap-detail">{item.detail}</dd>
            <dd className="ar-mono ar-muted ar-cap-tools">{item.tools}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
