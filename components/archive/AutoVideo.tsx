"use client"

import { useEffect, useRef, useState } from "react"
import { clips, type ClipId } from "@/content/media"

type Props = {
  clip: ClipId
  label: string
  className?: string
  toggle?: boolean
}

// Muted, looped, inline playback with two observers: one arms the source when the
// clip is within 400px of the viewport, the other starts it when it is actually
// visible and pauses it when it leaves. Nothing is fetched until then (preload="none").
export default function AutoVideo({ clip, label, className = "", toggle = true }: Props) {
  const data = clips[clip]
  const ref = useRef<HTMLVideoElement>(null)
  const [armed, setArmed] = useState(false)
  const [visible, setVisible] = useState(false)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const near = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setArmed(true)
          near.disconnect()
        }
      },
      { rootMargin: "400px 0px" },
    )
    const seen = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.12 })
    near.observe(el)
    seen.observe(el)
    return () => {
      near.disconnect()
      seen.disconnect()
    }
  }, [])

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!armed) return
    el.load()
  }, [armed])

  useEffect(() => {
    const el = ref.current
    if (!el || !armed) return
    if (visible && !paused) el.play().catch(() => {})
    else el.pause()
  }, [visible, paused, armed])

  return (
    <div className={`ar-autovideo ${className}`}>
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="none"
        poster={data.poster}
        width={data.width}
        height={data.height}
        aria-label={label}
        disablePictureInPicture
        disableRemotePlayback
      >
        {armed ? (
          <>
            {data.mobile?.webm ? <source media="(max-width: 767px)" src={data.mobile.webm} type="video/webm" /> : null}
            {data.mobile ? <source media="(max-width: 767px)" src={data.mobile.mp4} type="video/mp4" /> : null}
            {data.webm ? <source src={data.webm} type="video/webm" /> : null}
            <source src={data.mp4} type="video/mp4" />
          </>
        ) : null}
      </video>
      {toggle ? (
        <button type="button" className="ar-video-toggle ar-mono" onClick={() => setPaused((p) => !p)} aria-pressed={paused}>
          {paused ? "Play" : "Pause"}
        </button>
      ) : null}
    </div>
  )
}
