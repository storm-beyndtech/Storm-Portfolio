"use client"

import { useEffect, useRef, useState, useSyncExternalStore } from "react"

const reducedQuery = "(prefers-reduced-motion: reduce)"
function subscribe(callback: () => void) {
  const mq = window.matchMedia(reducedQuery)
  mq.addEventListener("change", callback)
  return () => mq.removeEventListener("change", callback)
}
function useReduced() {
  return useSyncExternalStore(subscribe, () => window.matchMedia(reducedQuery).matches, () => true)
}

type Loop = {
  src: string
  webm: string
  poster: string
  width: number
  height: number
  label: string
  title: string
  caption: string
}

// Plays while on screen, pauses off screen. Starts paused under reduced motion,
// and the Play/Pause button always wins over both.
function LoopFigure({ loop, className }: { loop: Loop; className: string }) {
  const reduced = useReduced()
  const ref = useRef<HTMLVideoElement>(null)
  const [visible, setVisible] = useState(false)
  const [choice, setChoice] = useState<boolean | null>(null)
  const playing = choice ?? !reduced

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.4 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (playing && visible) el.play().catch(() => {})
    else el.pause()
  }, [playing, visible])

  return (
    <figure className={`ar-loop ${className} ar-reveal`}>
      <div className="ar-loop-frame">
        <video
          ref={ref}
          muted
          loop
          playsInline
          preload="none"
          poster={loop.poster}
          width={loop.width}
          height={loop.height}
          aria-label={loop.title}
        >
          <source src={loop.webm} type="video/webm" />
          <source src={loop.src} type="video/mp4" />
        </video>
        <span className="ar-slide-tag ar-mono">{loop.label} · video</span>
      </div>
      <figcaption>
        <span className="ar-loop-text">
          <strong>{loop.title}</strong>
          <span>{loop.caption}</span>
        </span>
        <button type="button" className="ar-reel-btn ar-mono" onClick={() => setChoice(!playing)} aria-pressed={!playing}>
          {playing ? "Pause" : "Play"}
        </button>
      </figcaption>
    </figure>
  )
}

export default function ShowcaseLoops() {
  return (
    <div className="ar-loops">
      <LoopFigure
        className="ar-loop-wide"
        loop={{
          src: "/work/rugburn-smart-money.mp4",
          webm: "/work/rugburn-smart-money.webm",
          poster: "/work/rugburn-smart-money-poster.webp",
          width: 1156,
          height: 424,
          label: "Product capture",
          title: "Smart Money map",
          caption: "Top traders by PnL on rugburn.io, drawn as a risk-graded 3D map. Eight seconds from a live-product recording, table cropped out.",
        }}
      />
      <LoopFigure
        className="ar-loop-film"
        loop={{
          src: "/work/rugburn-film-loop.mp4",
          webm: "/work/rugburn-film-loop.webm",
          poster: "/work/rugburn-film-loop-poster.webp",
          width: 1280,
          height: 720,
          label: "Brand / campaign visual",
          title: "Homepage film, 8-second loop",
          caption: "A van cut to a face-tracking close-up, from the rugburn.io homepage film. Brand film, not case evidence.",
        }}
      />
    </div>
  )
}
