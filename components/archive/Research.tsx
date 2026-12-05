import { research } from "@/content/archive"
import { ExternalIcon } from "./Icons"
import SectionHead from "./SectionHead"

export default function Research() {
  return (
    <section className="ar-section" id="research" aria-labelledby="research-title">
      <SectionHead
       
        title="Published research"
        id="research-title"
        note="X Articles on @rugburn_tm, newest first. Observed on-chain activity, with the evidence and its limits in each piece."
      />
      <ol className="ar-index">
        {research.map((item) => (
          <li key={item.id} className="ar-reveal">
            <a href={item.url} target="_blank" rel="noreferrer">
              <span className="ar-mono ar-muted ar-index-id">{item.id}</span>
              <span className="ar-index-title">{item.title}</span>
              <time className="ar-mono ar-muted ar-index-date" dateTime={item.dateTime}>{item.date}</time>
              <span className="ar-index-go"><ExternalIcon /><span className="visually-hidden">(opens on X)</span></span>
            </a>
          </li>
        ))}
      </ol>
    </section>
  )
}
