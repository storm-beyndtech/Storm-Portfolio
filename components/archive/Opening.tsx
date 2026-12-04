import { cv, opening } from "@/content/archive"
import { DownloadIcon } from "./Icons"
import TopologyFigure from "./TopologyFigure"

export default function Opening() {
  return (
    <section className="ar-opening" aria-labelledby="ar-title">
      <div className="ar-grid ar-opening-body">
        <div className="ar-opening-copy">
          <p className="ar-eyebrow">{opening.eyebrow}</p>
          <h1 id="ar-title">{opening.title}</h1>
          <p className="ar-lede">{opening.subline}</p>
          <p className="ar-founder">{opening.founder}</p>
          <div className="ar-cv">
            {[cv.engineering, cv.investigation].map((item) => (
              <a key={item.href} className="ar-button" href={item.href} download>
                <DownloadIcon />
                <span>{item.label}</span>
                <span className="ar-mono ar-muted ar-button-meta">PDF</span>
              </a>
            ))}
          </div>
        </div>
        <figure className="ar-opening-figure">
          <TopologyFigure variant="small" />
          <figcaption className="ar-mono ar-muted">Fig. 0 · Funding topology, schematic. Not case data.</figcaption>
        </figure>
      </div>
      <div className="ar-grid ar-opening-foot">
        <p className="ar-mono">{opening.location}</p>
        <p className="ar-mono ar-right">{opening.reach}</p>
      </div>
    </section>
  )
}
