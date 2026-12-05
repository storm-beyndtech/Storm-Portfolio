import Image from "next/image"
import { cv, opening } from "@/content/archive"
import { profile } from "@/content/profile"
import { DownloadIcon, ExternalIcon } from "./Icons"

export default function Opening() {
  return (
    <section className="ar-opening" aria-labelledby="ar-title">
      <div className="ar-grid ar-opening-body">
        <div className="ar-portrait">
          <Image
            src="/Avatar.jpeg"
            alt="Victor Nwachukwu (Storm)"
            width={729}
            height={918}
            sizes="(min-width: 1024px) 220px, 120px"
            priority
          />
        </div>
        <div className="ar-opening-copy">
          <p className="ar-eyebrow">{opening.eyebrow}</p>
          <h1 id="ar-title">{opening.title}</h1>
          <p className="ar-lede">{profile.description}</p>
          <p className="ar-founder">{opening.founder}</p>
        </div>
        <div className="ar-opening-actions">
          <div className="ar-cv">
            {[cv.engineering, cv.investigation].map((item) => (
              <a key={item.href} className="ar-button" href={item.href} download>
                <DownloadIcon />
                <span>{item.label}</span>
                <span className="ar-mono ar-muted ar-button-meta">PDF</span>
              </a>
            ))}
          </div>
          <p className="ar-social">
            <a href={profile.links.github} target="_blank" rel="noreferrer">GitHub <ExternalIcon /></a>
            <a href={profile.links.x} target="_blank" rel="noreferrer">X <ExternalIcon /></a>
          </p>
        </div>
      </div>
      <div className="ar-grid ar-opening-foot">
        <p className="ar-mono">{opening.location}</p>
        <p className="ar-mono ar-right">{opening.reach}</p>
      </div>
    </section>
  )
}
