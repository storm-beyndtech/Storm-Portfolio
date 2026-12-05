import Image from "next/image"
import Link from "next/link"
import { archive, experiments } from "@/content/archive"
import { NextIcon } from "./Icons"

// Real captures from each case study. Dash NG Shop has no capture yet, so it
// shows a plain tile instead of a mock.
const thumbs: Record<string, { src: string; alt: string } | undefined> = {
  Nakupenda: { src: "/media/archive-nakupenda.webp", alt: "Nakupenda onboarding screen" },
  Rasman: { src: "/media/archive-rasman.webp", alt: "Rasman storefront hero" },
  Pearlcity: { src: "/media/archive-pearlcity.webp", alt: "Pearlcity interface" },
}

export default function Archive() {
  return (
    <section className="ar-section ar-archive-section" id="archive" aria-labelledby="archive-title">
      <header className="ar-archive-head">
        <h2 id="archive-title" className="ar-mono">Extended archive</h2>
        <p className="ar-muted">Earlier product, design and engineering work.</p>
      </header>
      <ul className="ar-tiles">
        {archive.map((item) => {
          const thumb = thumbs[item.name]
          return (
            <li key={item.name} className="ar-reveal">
              <Link href={item.href} className="ar-tile">
                <span className="ar-tile-media">
                  {thumb ? (
                    <Image src={thumb.src} alt={thumb.alt} width={720} height={512} sizes="(min-width: 1024px) 22vw, 46vw" loading="lazy" />
                  ) : (
                    <span className="ar-tile-blank ar-mono" aria-hidden="true">No capture yet</span>
                  )}
                </span>
                <span className="ar-tile-name">{item.name} <NextIcon /></span>
                <span className="ar-muted ar-tile-type">{item.type}</span>
                {item.years ? <span className="ar-mono ar-muted">{item.years}</span> : null}
              </Link>
            </li>
          )
        })}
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
    </section>
  )
}
