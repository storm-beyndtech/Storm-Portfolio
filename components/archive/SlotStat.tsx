"use client"

import { useEffect, useRef, useState } from "react"

const STRIP = Array.from({ length: 30 }, (_, i) => String(i % 10))
const SLOT_EM = 1.08

export default function SlotStat({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [active, setActive] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true)
          io.disconnect()
        }
      },
      { threshold: 0.5 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <span ref={ref} className={`ar-slot${active ? " is-active" : ""}`}>
      <span className="visually-hidden">{value}</span>
      <span className="ar-slot-row" aria-hidden="true">
        {value.split("").map((ch, i) => {
          if (!/[0-9]/.test(ch)) {
            return (
              <span key={`${ch}-${i}`} className="ar-slot-sep">
                {ch}
              </span>
            )
          }
          const digit = Number(ch)
          return (
            <span key={`${ch}-${i}`} className="ar-slot-window">
              <span
                className="ar-slot-track"
                style={{
                  ["--slot-end" as string]: `-${(20 + digit) * SLOT_EM}em`,
                  ["--slot-delay" as string]: `${i * 70}ms`,
                }}
              >
                {STRIP.map((d, j) => (
                  <span key={j}>{d}</span>
                ))}
              </span>
            </span>
          )
        })}
      </span>
    </span>
  )
}
