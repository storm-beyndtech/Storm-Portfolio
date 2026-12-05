import Image from "next/image"
import Link from "next/link"
import { archive, experiments } from "@/content/archive"
import { NextIcon } from "./Icons"

// Real captures from each case study. Projects without a capture are hidden
// until one exists.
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
        {archive.filter((item) => thumbs[item.name]).map((item) => {
          const thumb = thumbs[item.name]!
          return (
            <li key={item.name} className="ar-reveal">
              <Link href={item.href} className="ar-tile">
                <span className="ar-tile-media">
                  <Image src={thumb.src} alt={thumb.alt} width={720} height={512} sizes="(min-width: 1024px) 22vw, 46vw" loading="lazy" />
                </span>
                <span className="ar-tile-name">{item.name} <NextIcon /></span>
                <span className="ar-muted ar-tile-type">{item.type}</span>
                {item.years ? <span className="ar-mono ar-muted">{item.years}</span> : null}
              </Link>
            </li>
          )
        })}
      </ul>
      {archive.filter((item) => !thumbs[item.name]).map((item) => (
        <div key={item.name} className="ar-slim ar-reveal">
          <Link href={item.href} className="ar-slim-name">{item.name} <NextIcon /></Link>
          <p className="ar-slim-copy">
            <span className="ar-muted">{item.type}.</span> {"note" in item ? item.note : null}
          </p>
          <div className="ar-tape" role="img" aria-label="Event flow, illustrative: order placed, payment verified, stock reserved, staff notified, admin view updated">
            <span className="ar-tape-label ar-mono">Event flow, illustrative</span>
            <span className="ar-tape-window">
              <span className="ar-tape-track ar-mono" aria-hidden="true">
                {[0, 1].map((copy) => (
                  <span key={copy} className="ar-tape-run">
                    <span>order.placed</span><i>→</i>
                    <span>payment.verified</span><i>→</i>
                    <span>stock.reserved</span><i>→</i>
                    <span>staff.notified</span><i>→</i>
                    <span>admin.view.updated</span><i>·</i>
                  </span>
                ))}
              </span>
            </span>
          </div>
        </div>
      ))}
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
