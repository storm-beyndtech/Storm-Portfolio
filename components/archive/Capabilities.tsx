import { capabilities } from "@/content/archive"
import SectionHead from "./SectionHead"

export default function Capabilities() {
  return (
    <section className="ar-section" id="capabilities" aria-labelledby="capabilities-title">
      <SectionHead index="E" title="Capabilities" id="capabilities-title" />
      <dl className="ar-capabilities">
        {capabilities.map((item) => (
          <div key={item.domain}>
            <dt>{item.domain}</dt>
            <dd className="ar-cap-detail">{item.detail}</dd>
            <dd className="ar-mono ar-muted ar-cap-tools">{item.tools}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
