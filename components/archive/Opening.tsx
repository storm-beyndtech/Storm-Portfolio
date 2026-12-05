import Image from "next/image"
import { cv, opening } from "@/content/archive"
import { profile } from "@/content/profile"
import { DownloadIcon, ExternalIcon } from "./Icons"

// Decorative only: converging lines, no data, no labels.
function Lines() {
  const starts = [8, 20, 32, 44, 56, 68, 80, 92]
  return (
    <svg className="ar-opening-lines" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      {starts.map((y, i) => (
        <path
          key={y}
          d={`M0 ${y} C 480 ${y}, 720 50, 900 50 L 1000 50`}
          className={i === 3 ? "is-hot" : undefined}
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  )
}

export default function Opening() {
  return (
    <section className="ar-opening" aria-labelledby="ar-title">
      <div className="ar-opening-layer" aria-hidden="true"><div className="ar-opening-drift"><Lines /></div></div>
      <div className="ar-grid ar-opening-body">
        <figure className="ar-portrait">
          <div className="ar-portrait-depth">
            <Image
              src="/media/portrait-crop.webp"
              alt="Victor Nwachukwu (Storm)"
              width={400}
              height={510}
              sizes="(min-width: 768px) 24vw, 96px"
              priority
            />
          </div>
        </figure>
        <div className="ar-opening-copy">
          <h1 id="ar-title">{opening.title}</h1>
          <p className="ar-lede">{profile.description}</p>
          <p className="ar-founder">{opening.founder} {opening.location}.</p>
        </div>
        <div className="ar-opening-actions">
          <div className="ar-cv">
            {[cv.engineering, cv.investigation].map((item) => (
              <a key={item.href} className="ar-button" href={item.href} download>
                <DownloadIcon />
                <span>{item.label}</span>
              </a>
            ))}
          </div>
          <p className="ar-social">
            <a href={profile.links.github} target="_blank" rel="noreferrer">GitHub <ExternalIcon /></a>
            <a href={profile.links.x} target="_blank" rel="noreferrer">X <ExternalIcon /></a>
          </p>
        </div>
      </div>
    </section>
  )
}
