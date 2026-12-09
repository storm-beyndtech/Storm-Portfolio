"use client"

import Image from "next/image"
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react"
import { reel, reelKindLabel, type ReelItem } from "@/content/reel"
import { ExternalIcon } from "./Icons"

const ADVANCE_MS = 7000

const reducedQuery = "(prefers-reduced-motion: reduce)"
function subscribeReduced(callback: () => void) {
  const mq = window.matchMedia(reducedQuery)
  mq.addEventListener("change", callback)
  return () => mq.removeEventListener("change", callback)
}

// Server render assumes reduced motion, so slides don't advance before hydration.
function usePrefersReducedMotion() {
  return useSyncExternalStore(subscribeReduced, () => window.matchMedia(reducedQuery).matches, () => true)
}

function Slide({ item, index, total, active, near, playing }: { item: ReelItem; index: number; total: number; active: boolean; near: boolean; playing: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    if (active && playing) {
      video.play().catch(() => {})
    } else {
      video.pause()
    }
  }, [active, playing, near])

  const ratio = item.width / item.height
  const fit = Math.abs(ratio - 16 / 9) > 0.08
  return (
    <li
      className={`ar-slide${active ? " is-active" : ""}`}
      aria-roledescription="slide"
      aria-label={`${index + 1} of ${total}: ${item.title}`}
      data-index={index}
    >
      <figure>
        <div className={`ar-slide-media${fit ? " is-fit" : ""}`}>
          {item.type === "video" && near ? (
            <video
              ref={videoRef}
              muted
              loop
              playsInline
              preload="none"
              poster={item.poster}
              aria-label={item.title}
            >
              {item.webm ? <source src={item.webm} type="video/webm" /> : null}
              <source src={item.src} type="video/mp4" />
            </video>
          ) : (
            <Image
              src={item.type === "video" ? item.poster ?? item.src : item.src}
              alt={item.title}
              width={item.width}
              height={item.height}
              sizes="(min-width: 1024px) 60vw, 88vw"
              loading={index === 0 ? "eager" : "lazy"}
            />
          )}
          <span className="ar-slide-tag ar-mono">{reelKindLabel[item.kind]}{item.type === "video" ? " · video" : ""}</span>
          <span className="ar-slide-count ar-mono" aria-hidden="true">{String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</span>
        </div>
        <figcaption>
          <strong>{item.title}</strong>
          <span>{item.caption}</span>
          {item.href ? (
            <a href={item.href} target="_blank" rel="noreferrer" tabIndex={active ? 0 : -1}>
              Source <ExternalIcon /><span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          ) : null}
        </figcaption>
      </figure>
    </li>
  )
}

export default function Reel() {
  const reduced = usePrefersReducedMotion()
  const trackRef = useRef<HTMLOListElement>(null)
  const [active, setActive] = useState(0)
  const [choice, setChoice] = useState<boolean | null>(null)
  const [hold, setHold] = useState(false)
  const [visible, setVisible] = useState(false)
  // Let the poster paint and the page settle before the first video starts.
  const [settled, setSettled] = useState(false)
  useEffect(() => {
    const done = () => setSettled(true)
    if (document.readyState === "complete") {
      const id = window.setTimeout(done, 300)
      return () => window.clearTimeout(id)
    }
    window.addEventListener("load", done, { once: true })
    return () => window.removeEventListener("load", done)
  }, [])
  const total = reel.length

  // Videos always autoplay (Storm's call). Reduced motion only stops the
  // slides from advancing on their own.
  const playing = choice ?? true
  const advancing = playing && !reduced

  const goTo = useCallback(
    (index: number) => {
      const track = trackRef.current
      if (!track) return
      const next = (index + total) % total
      const slide = track.children[next] as HTMLElement | undefined
      if (!slide) return
      track.scrollTo({ left: slide.offsetLeft - track.offsetLeft, behavior: reduced ? "auto" : "smooth" })
    },
    [reduced, total],
  )

  // Track which slide is centred.
  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const left = track.scrollLeft
        let best = 0
        let bestDistance = Infinity
        Array.from(track.children).forEach((child, i) => {
          const d = Math.abs((child as HTMLElement).offsetLeft - track.offsetLeft - left)
          if (d < bestDistance) {
            bestDistance = d
            best = i
          }
        })
        setActive(best)
      })
    }
    track.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      track.removeEventListener("scroll", onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  // Only run while the reel is on screen.
  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.25 })
    io.observe(track)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!advancing || hold || !visible) return
    const id = window.setTimeout(() => goTo(active + 1), ADVANCE_MS)
    return () => window.clearTimeout(id)
  }, [active, advancing, hold, visible, goTo])

  function onKeyDown(event: React.KeyboardEvent) {
    if (event.key === "ArrowRight") {
      event.preventDefault()
      goTo(active + 1)
    } else if (event.key === "ArrowLeft") {
      event.preventDefault()
      goTo(active - 1)
    } else if (event.key === "Home") {
      event.preventDefault()
      goTo(0)
    } else if (event.key === "End") {
      event.preventDefault()
      goTo(total - 1)
    }
  }

  return (
    <section
      className="ar-reel"
      id="reel"
      aria-roledescription="carousel"
      aria-label="Work reel: selected product captures and published research media"
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setHold(false)
      }}
    >
      <div className="ar-reel-bar">
        <p className="ar-reel-title">
          <span className="ar-reel-rec" aria-hidden="true" />
          Reel <span className="ar-muted">{total} captures · shipped products and published cases</span>
        </p>
        <div className="ar-reel-controls">
          <button
            type="button"
            className="ar-reel-btn"
            onClick={() => setChoice(!playing)}
            aria-pressed={!playing}
          >
            {playing ? "Pause" : "Play"}
          </button>
          <button type="button" className="ar-reel-btn" onClick={() => goTo(active - 1)} aria-controls="ar-reel-track">Prev</button>
          <span className="ar-mono ar-reel-pos" aria-live="polite">{String(active + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</span>
          <button type="button" className="ar-reel-btn" onClick={() => goTo(active + 1)} aria-controls="ar-reel-track">Next</button>
        </div>
      </div>
      <ol id="ar-reel-track" className="ar-reel-track" ref={trackRef} tabIndex={0} onKeyDown={onKeyDown} aria-label="Slides. Use the left and right arrow keys to move.">
        {reel.map((item, i) => (
          <Slide
            key={item.id}
            item={item}
            index={i}
            total={total}
            active={i === active}
            near={Math.abs(i - active) <= 1}
            playing={playing && visible && settled}
          />
        ))}
      </ol>
      <div className="ar-reel-progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${(active + 1) / total})` }} />
      </div>
    </section>
  )
}
