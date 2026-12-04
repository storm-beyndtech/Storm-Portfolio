import Link from "next/link"
import { archive, experiments } from "@/content/archive"
import { NextIcon } from "./Icons"
import SectionHead from "./SectionHead"

export default function Archive() {
  return (
    <section className="ar-section" id="archive" aria-labelledby="archive-title">
      <SectionHead
        index="F"
        title="Extended archive"
        id="archive-title"
        note="Earlier product, design and engineering work."
      />
      <div className="ar-grid ar-archive">
        <ul className="ar-archive-list">
          {archive.map((item) => (
            <li key={item.name}>
              <Link href={item.href}>
                <span className="ar-archive-name">{item.name}</span>
                <span className="ar-muted">{item.type}</span>
                <span className="ar-mono ar-muted">{item.years}</span>
                <NextIcon />
              </Link>
            </li>
          ))}
        </ul>
        <div className="ar-experiments">
          <p className="ar-mono ar-muted">Experiments</p>
          <ul>
            {experiments.map((item) => (
              <li key={item.name}>
                {item.href ? <Link href={item.href}>{item.name}</Link> : <span>{item.name}</span>}
                <span className="ar-muted">{item.type}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
