import { evidence } from "@/content/profile"

export default function EvidenceRail() {
  return (
    <div className="evidence-rail-wrap">
      <p className="evidence-caption">Rugburn · production figures</p>
      <section className="evidence-rail" aria-label="Rugburn production figures">
        {evidence.map((item) => (
          <div key={item.label}>
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </div>
        ))}
      </section>
    </div>
  )
}
