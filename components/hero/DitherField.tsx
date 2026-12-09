"use client"

import { useEffect, useRef } from "react"
import { THEME_EVENT } from "@/components/site/theme"

// The ground behind the portrait: a slow acid field, ordered-dithered on the
// same 200-pixel grid as the portrait so the two read as one print. Bayer is
// used here rather than error diffusion because it stays put from frame to
// frame: only the field moves, the pattern does not boil.
// 200x267 cells at 20fps, paused off screen, one still frame under reduced motion.

const W = 200
const H = Math.round((W * 1241) / 930)
const BAYER = [
  0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26, 12, 44, 4, 36, 14, 46, 6, 38, 60, 28, 52, 20, 62, 30, 54, 22,
  3, 35, 11, 43, 1, 33, 9, 41, 51, 19, 59, 27, 49, 17, 57, 25, 15, 47, 7, 39, 13, 45, 5, 37, 63, 31, 55, 23, 61, 29, 53, 21,
].map((v) => (v + 0.5) / 64)

export default function DitherField() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const image = ctx.createImageData(W, H)
    const px = new Uint32Array(image.data.buffer)
    let ink = [0, 0, 0]
    let raf = 0
    let last = 0
    let visible = true
    const start = performance.now()

    const readInk = () => {
      const hex = getComputedStyle(document.documentElement).getPropertyValue("--ar-acc").trim() || "#98ad39"
      const n = parseInt(hex.slice(1), 16)
      ink = [(n >> 16) & 255, (n >> 8) & 255, n & 255]
    }

    // two inks: a faint and a full acid, little-endian RGBA packed
    const pack = (a: number) => (Math.round(a * 255) << 24) | (ink[2] << 16) | (ink[1] << 8) | ink[0]

    const draw = (now: number) => {
      const t = (now - start) / 1000
      const faint = pack(0.38)
      const full = pack(0.9)
      // a glow that breathes behind the head and drifts, crossed by slow bands
      const gx = W * (0.52 + 0.06 * Math.sin(t * 0.21))
      const gy = H * (0.34 + 0.05 * Math.cos(t * 0.17))
      const breathe = 0.85 + 0.15 * Math.sin(t * 0.6)
      for (let y = 0; y < H; y++) {
        const dy = (y - gy) / (H * 0.62)
        const row = (y & 7) * 8
        for (let x = 0; x < W; x++) {
          const dx = (x - gx) / (W * 0.62)
          const glow = Math.exp(-(dx * dx + dy * dy) * 2.6) * breathe
          const bands = 0.5 + 0.5 * Math.sin(x * 0.045 + y * 0.03 - t * 0.5) * Math.sin(y * 0.052 + t * 0.33)
          const v = glow * (0.62 + 0.38 * bands) - 0.08
          const level = v * 2
          const base = Math.floor(level)
          const idx = level - base > BAYER[row + (x & 7)] ? base + 1 : base
          px[y * W + x] = idx <= 0 ? 0 : idx === 1 ? faint : full
        }
      }
      ctx.putImageData(image, 0, 0)
    }

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop)
      if (!visible || document.hidden || now - last < 50) return
      last = now
      draw(now)
    }

    readInk()
    draw(performance.now())
    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting })
    io.observe(canvas)
    const onTheme = () => { readInk(); draw(performance.now()) }
    window.addEventListener(THEME_EVENT, onTheme)
    if (!reduced) raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      window.removeEventListener(THEME_EVENT, onTheme)
    }
  }, [])

  return <canvas ref={ref} className="hx-field" width={W} height={H} aria-hidden="true" />
}
