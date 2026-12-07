import Image from "next/image"
import { profile } from "@/content/profile"
import { GithubIcon, NextIcon, XIcon } from "./Icons"

export default function Opening() {
  return (
    <section className="ar-opening" aria-labelledby="ar-title">
      <div className="ar-grid ar-opening-body">
        <div className="ar-id">
          <figure className="ar-portrait">
            <Image
              className="ar-portrait-img"
              src="/media/portrait-cutout.webp"
              alt="Victor Nwachukwu (Storm)"
              width={930}
              height={1241}
              sizes="(min-width: 1024px) 240px, (min-width: 768px) 176px, 132px"
              priority
            />
            <span className="ar-burn" aria-hidden="true" />
            <span className="ar-hud" aria-hidden="true">
              <span className="ar-hud-frame" />
              <span className="ar-hud-scan" />
              <span className="ar-hud-mark">TRK-01</span>
              <span className="ar-hud-lock">Face lock 98.2</span>
            </span>
          </figure>
          <div className="ar-tag">
            <svg className="ar-tag-line" viewBox="0 0 40 32" width="40" height="32" aria-hidden="true" focusable="false">
              <path d="M0 0 V14 H20 L34 28 H40" fill="none" stroke="currentColor" strokeWidth="1" />
              <circle cx="1.5" cy="1.5" r="1.6" fill="currentColor" />
            </svg>
            <p className="ar-tag-body">
              <span className="ar-tag-kicker">Subject / 01</span>
              <strong className="ar-tag-name">Victor Nwachukwu</strong>
              <span className="ar-tag-meta">Port Harcourt, Nigeria</span>
              <span className="ar-tag-meta">Founder, Seametry &amp; Rugburn</span>
            </p>
          </div>
        </div>
        <h1 id="ar-title" className="ar-hero-title">
          <span className="ar-hero-l1">On-chain investigation</span>{" "}
          <span className="ar-hero-l2">and engineering.</span>
        </h1>
        <p className="ar-lede">{profile.description}</p>
        <div className="ar-hero-side">
          <div className="ar-hero-actions">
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
      </div>
      <div className="ar-ruler" aria-hidden="true" />
    </section>
  )
}
