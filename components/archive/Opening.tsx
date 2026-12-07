import Image from "next/image"
import { profile } from "@/content/profile"
import { GithubIcon, NextIcon, XIcon } from "./Icons"

export default function Opening() {
  return (
    <section className="ar-opening" aria-labelledby="ar-title">
      <div className="ar-hero-meta">
        <span>File 001</span>
        <span>Subject / Victor Nwachukwu</span>
        <span>Port Harcourt, NG</span>
        <span>2026</span>
      </div>
      <div className="ar-grid ar-opening-body">
        <div className="ar-id">
          <figure className="ar-portrait">
            <Image
              className="ar-portrait-img"
              src="/media/portrait-cutout.webp"
              alt="Victor Nwachukwu (Storm)"
              width={930}
              height={1241}
              sizes="(min-width: 1200px) 240px, (min-width: 768px) 220px, 120px"
              priority
            />
            <span className="ar-burn" aria-hidden="true" />
            <span className="ar-hud" aria-hidden="true">
              <span className="ar-hud-frame">
                <span className="ar-hud-c ar-hud-c-tl" />
                <span className="ar-hud-c ar-hud-c-tr" />
                <span className="ar-hud-c ar-hud-c-bl" />
                <span className="ar-hud-c ar-hud-c-br" />
              </span>
              <span className="ar-hud-reticle" />
              <span className="ar-hud-scan" />
              <span className="ar-hud-read ar-hud-read-a">TRK-01</span>
              <span className="ar-hud-read ar-hud-read-b">Lock 98.2</span>
              <span className="ar-hud-read ar-hud-read-c">X042 / Y018</span>
              <span className="ar-hud-read ar-hud-read-d">SC04</span>
              <span className="ar-hud-bar">
                <span />
              </span>
            </span>
          </figure>
          <div className="ar-tag">
            <svg className="ar-tag-line" viewBox="0 0 44 36" width="44" height="36" aria-hidden="true" focusable="false">
              <path
                className="ar-tag-path"
                d="M1 1 V16 H24 L38 30 H44"
                pathLength="1"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
              />
              <circle className="ar-tag-dot" cx="1.5" cy="1.5" r="1.7" fill="currentColor" />
            </svg>
            <p className="ar-tag-body">
              <span className="ar-tag-kicker">Subject / 001</span>
              <strong className="ar-tag-name">Victor Nwachukwu</strong>
              <span className="ar-tag-meta">Port Harcourt, Nigeria</span>
              <span className="ar-tag-meta">Founder, Seametry &amp; Rugburn</span>
            </p>
          </div>
        </div>
        <div className="ar-hero-copy">
          <div className="ar-hero-head">
            <p className="ar-hero-kicker">
              <span className="ar-hero-kicker-rule" aria-hidden="true" />
              Independent archive / On-chain investigation
            </p>
            <h1 id="ar-title" className="ar-hero-title">
              <span className="ar-hero-l1">I trace the money.</span>
              <span className="ar-hero-l2">I publish the proof.</span>
            </h1>
          </div>
          <div className="ar-hero-lower">
            <p className="ar-lede">
              I follow Solana funding paths until the story stops changing, then build the systems that keep it honest.
              Every figure carries a source. Every claim carries its limits.
            </p>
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
      </div>
      <div className="ar-ruler" aria-hidden="true" />
    </section>
  )
}
