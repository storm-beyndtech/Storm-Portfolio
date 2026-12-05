"use client"

import { useEffect } from "react"

// Pointer-aware details. Both are skipped under reduced motion and on touch
// screens, and both only set CSS variables: nothing here moves layout.
const controls = ".ar-button, .ar-reel-btn, .ar-nav a, .ar-menu-button, .ar-links a, .ar-social a, .ar-footer-links a, .ar-contact .primary-button"

export default function Interactions() {
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)")
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)")
    if (!motion.matches || !fine.matches) return

    const hero = document.querySelector<HTMLElement>(".ar-opening")
    let frame = 0
    let last: PointerEvent | null = null

    const apply = () => {
      frame = 0
      const event = last
      if (!event) return
      const target = (event.target as Element | null)?.closest<HTMLElement>(controls)
      if (target) {
        const rect = target.getBoundingClientRect()
        target.style.setProperty("--mx", `${event.clientX - rect.left}px`)
        target.style.setProperty("--my", `${event.clientY - rect.top}px`)
      }
      if (hero) {
        const rect = hero.getBoundingClientRect()
        if (event.clientY >= rect.top && event.clientY <= rect.bottom) {
          hero.style.setProperty("--px", String(((event.clientX / window.innerWidth) * 2 - 1).toFixed(3)))
          hero.style.setProperty("--py", String((((event.clientY - rect.top) / rect.height) * 2 - 1).toFixed(3)))
        }
      }
    }
    const onMove = (event: PointerEvent) => {
      last = event
      if (!frame) frame = requestAnimationFrame(apply)
    }
    document.addEventListener("pointermove", onMove, { passive: true })
    return () => {
      document.removeEventListener("pointermove", onMove)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])
  return null
}
