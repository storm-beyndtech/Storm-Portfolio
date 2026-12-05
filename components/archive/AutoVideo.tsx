"use client"

import { useEffect, useRef, useState } from "react"

type Props = {
  src: string
  webm?: string
  poster: string
  width: number
  height: number
  label: string
  className?: string
}

// Always autoplays (muted, looped, inline). It pauses only while off screen,
// to save the CPU, and offers a Pause button.
export default function AutoVideo({ src, webm, poster, width, height, label, className = "" }: Props) {
  const ref = useRef<HTMLVideoElement>(null)
  const [visible, setVisible] = useState(true)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.15 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (visible && !paused) el.play().catch(() => {})
    else el.pause()
  }, [visible, paused])

  return (
    <div className={`ar-autovideo ${className}`}>
      <video ref={ref} autoPlay muted loop playsInline preload="metadata" poster={poster} width={width} height={height} aria-label={label}>
        {webm ? <source src={webm} type="video/webm" /> : null}
        <source src={src} type="video/mp4" />
      </video>
      <button type="button" className="ar-video-toggle ar-mono" onClick={() => setPaused((p) => !p)} aria-pressed={paused}>
        {paused ? "Play" : "Pause"}
      </button>
    </div>
  )
}
