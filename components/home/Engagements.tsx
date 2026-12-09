import SectionHead from "@/components/archive/SectionHead"
import { NextIcon } from "@/components/archive/Icons"
import { engagements } from "@/content/home"

export default function Engagements() {
  return (
    <section className="ar-section eg" id="engagements" aria-labelledby="engagements-title">
      <SectionHead title="Engagements" id="engagements-title" note="Three ways to work together. Remote, worldwide." />
      <ol className="eg-list">
        {engagements.map((item, i) => (
          <li key={item.id} className="eg-item ar-reveal">
            <p className="eg-index" aria-hidden="true">{String(i + 1).padStart(2, "0")}</p>
            <h3 className="eg-name">{item.name}</h3>
            <p className="eg-who">{item.who}</p>
            <ul className="eg-deliver">
              {item.deliverables.map((line) => <li key={line}>{line}</li>)}
            </ul>
            <dl className="eg-meta ar-mono">
              <div><dt>Format</dt><dd>{item.format}</dd></div>
              <div><dt>Stack</dt><dd>{item.tools}</dd></div>
            </dl>
            <a className="eg-cta" href="#contact">Start this <NextIcon /></a>
          </li>
        ))}
      </ol>
    </section>
  )
}
