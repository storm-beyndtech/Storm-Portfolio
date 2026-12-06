import Image from "next/image"
import { opening } from "@/content/archive"
import { profile } from "@/content/profile"
import { GithubIcon, NextIcon, XIcon } from "./Icons"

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
                sizes="(min-width: 1024px) 240px, (min-width: 768px) 176px, 112px"
                priority
              />
            </div>
            <div className="ar-heat" aria-hidden="true" />
            <div className="ar-heat-grid" aria-hidden="true" />
            <div className="ar-scan" aria-hidden="true" />
            <div className="ar-track" aria-hidden="true" />
            <div className="ar-surveil" aria-hidden="true">
              <span className="ar-surveil-head"><span className="ar-surveil-dot" />TRK-01 · subject</span>
              <span className="ar-surveil-name">Victor Nwachukwu</span>
              <span className="ar-surveil-meta ar-surveil-role">On-chain investigation</span>
              <span className="ar-surveil-meta">Port Harcourt, NG</span>
            </div>
          </figure>
        </div>
        <h1 id="ar-title" className="ar-hero-title">
          <span className="ar-hero-l1">On-chain investigation</span>{" "}
          <span className="ar-hero-l2">and engineering.</span>
        </h1>
        <p className="ar-lede">{profile.description}</p>
        <div className="ar-hero-side">
          <p className="ar-founder">{opening.founder}</p>
          <a className="ar-button ar-hero-contact" href="#contact">
            <span>Contact</span>
            <NextIcon />
          </a>
          <p className="ar-social">
            <a href={profile.links.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <GithubIcon />
            </a>
            <a href={profile.links.x} target="_blank" rel="noreferrer" aria-label="X">
              <XIcon />
            </a>
          </p>
        </div>
      </div>
      <div className="ar-ruler" aria-hidden="true" />
    </section>
  )
}
