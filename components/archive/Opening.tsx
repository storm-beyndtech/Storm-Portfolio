import Image from "next/image"
import { cv, opening } from "@/content/archive"
import { profile } from "@/content/profile"
import { DownloadIcon, ExternalIcon } from "./Icons"

export default function Opening() {
  return (
    <section className="ar-opening" aria-labelledby="ar-title">
      <div className="ar-grid ar-opening-body">
        <div className="ar-id">
          <figure className="ar-portrait">
            <div className="ar-portrait-depth">
              <Image
                src="/media/portrait-colour.webp"
                alt="Victor Nwachukwu (Storm)"
                width={400}
                height={510}
                sizes="(min-width: 1024px) 136px, 72px"
                priority
              />
            </div>
          </figure>
          <p className="ar-id-text">
            <strong>{profile.name}</strong>
            <span>Storm · {opening.location}</span>
          </p>
        </div>
        <h1 id="ar-title" className="ar-hero-title">
          <span className="ar-hero-l1">On-chain investigation</span>{" "}
          <span className="ar-hero-l2">and engineering.<span className="ar-caret" aria-hidden="true" /></span>
        </h1>
        <p className="ar-lede">{profile.description}</p>
        <div className="ar-hero-side">
          <p className="ar-founder">{opening.founder}</p>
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
      <div className="ar-ruler" aria-hidden="true" />
    </section>
  )
}
