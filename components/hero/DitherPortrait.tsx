"use client"

import { useEffect, useRef, useState } from "react"
import type { Theme } from "@/components/site/theme"
import { useTheme } from "@/components/site/useTheme"
import DitherField from "./DitherField"
import { hexToRgb, ramps, toneField } from "./tones"

// The portrait is re-drawn in the browser from the cutout: a red-filter tone
// field, levelled against the subject only (see tones.ts), Floyd–Steinberg
// dithered into five neutral tones that follow the theme, over a moving acid
// field (DitherField). The lens shows the same photograph in
// continuous black and white, rendered once at a higher resolution in idle
// time; hovering only moves a circular clip, so nothing is redrawn per move.

const SRC = "/media/portrait-cutout.webp"
const W = 200
const H = Math.round((W * 1241) / 930)
const LENS = 26
const MASK = 110
const HI = 600 // lens resolution, wide enough for a 2x screen at the hero's size

type Source = { lum: Float32Array; alpha: Uint8ClampedArray }
type Mono = { lum: Float32Array; alpha: Uint8ClampedArray; w: number; h: number }

// continuous tone between the darkest and lightest stop of the theme's ramp
function paintMono(canvas: HTMLCanvasElement | null, mono: Mono | null, theme: Theme) {
  const ctx = canvas?.getContext("2d")
  if (!ctx || !mono) return
  const [a, , , , b] = ramps[theme].map(hexToRgb)
  const out = ctx.createImageData(mono.w, mono.h)
  const d = out.data
  for (let i = 0; i < mono.lum.length; i++) {
    if (mono.alpha[i] < MASK) continue
    const t = mono.lum[i]
    d[i * 4] = a[0] + (b[0] - a[0]) * t
    d[i * 4 + 1] = a[1] + (b[1] - a[1]) * t
    d[i * 4 + 2] = a[2] + (b[2] - a[2]) * t
    d[i * 4 + 3] = 255
  }
  ctx.putImageData(out, 0, 0)
}

function dither(src: Source, theme: Theme, ctx: CanvasRenderingContext2D) {
  const tones = ramps[theme].map(hexToRgb)
  const n = tones.length - 1
  const out = ctx.createImageData(W, H)
  const d = out.data
  const { lum, alpha } = src
  const err = Float32Array.from(lum)
  const spread = (x: number, y: number, e: number, w: number) => {
    if (x < 0 || x >= W || y >= H) return
    err[y * W + x] += e * w
  }
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const i = y * W + x
      if (alpha[i] < MASK) continue
      // Floyd–Steinberg: the full error, spread right and down
      const v = err[i]
      const idx = Math.min(Math.max(Math.round(v * n), 0), n)
      const e = v - idx / n
      spread(x + 1, y, e, 7 / 16); spread(x - 1, y + 1, e, 3 / 16); spread(x, y + 1, e, 5 / 16); spread(x + 1, y + 1, e, 1 / 16)
      const o = i * 4
      d[o] = tones[idx][0]
      d[o + 1] = tones[idx][1]
      d[o + 2] = tones[idx][2]
      d[o + 3] = 255
    }
  }
  return out
}


export default function DitherPortrait() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const monoRef = useRef<HTMLCanvasElement>(null)
  const lensRef = useRef<HTMLSpanElement>(null)
  const src = useRef<Source | null>(null)
  const raf = useRef(0)
  const [mono, setMono] = useState<Mono | null>(null)
  const revealed = useRef(false)
  const theme: Theme = useTheme()
  const [ready, setReady] = useState(false)

  // load and measure the source once
  useEffect(() => {
    let cancelled = false
    let idle = 0
    const img = new Image()
    img.decoding = "async"
    img.src = SRC
    img.decode().then(() => {
      if (cancelled) return
      const read = (w: number, h: number) => {
        const c = document.createElement("canvas")
        c.width = w
        c.height = h
        const cx = c.getContext("2d", { willReadFrequently: true })
        if (!cx) return null
        cx.drawImage(img, 0, 0, w, h)
        return toneField(cx.getImageData(0, 0, w, h).data, w, h, MASK)
      }
      const field = read(W, H)
      if (!field) return
      src.current = field
      setReady(true)
      // the lens copy is only needed once someone hovers: build it when idle
      const hiH = Math.round((HI * 1241) / 930)
      const build = () => {
        if (cancelled) return
        const hi = read(HI, hiH)
        if (hi) setMono({ ...hi, w: HI, h: hiH })
      }
      // Safari has no requestIdleCallback; a short timeout stands in
      idle = typeof window.requestIdleCallback === "function" ? window.requestIdleCallback(build, { timeout: 3000 }) : -window.setTimeout(build, 1500)
    }).catch(() => {})
    return () => {
      cancelled = true
      if (idle > 0) window.cancelIdleCallback(idle)
      else window.clearTimeout(-idle)
    }
  }, [])

  // compute the dithered frame when the inputs change; reveal it once
  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext("2d")
    const source = src.current
    if (!ready || !ctx || !source) return
    const image = dither(source, theme, ctx)
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (revealed.current || reduced) {
      revealed.current = true
      ctx.putImageData(image, 0, 0)
      return
    }
    revealed.current = true
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min((now - start) / 1200, 1)
      const cut = Math.ceil((1 - Math.pow(1 - t, 3)) * H)
      ctx.clearRect(0, 0, W, H)
      ctx.putImageData(image, 0, 0, 0, 0, W, cut)
      if (t < 1) raf.current = requestAnimationFrame(tick)
    }
    raf.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf.current)
  }, [ready, theme])

  useEffect(() => {
    paintMono(monoRef.current, mono, theme)
  }, [mono, theme])

  function onMove(event: React.PointerEvent<HTMLDivElement>) {
    const lens = lensRef.current
    const black = monoRef.current
    if (event.pointerType === "touch" || !lens || !black || !mono) return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    const r = (LENS / W) * rect.width
    cancelAnimationFrame(raf.current)
    raf.current = requestAnimationFrame(() => {
      lens.hidden = false
      black.hidden = false
      lens.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`
      black.style.clipPath = `circle(${r}px at ${x}px ${y}px)`
    })
  }

  function onLeave() {
    cancelAnimationFrame(raf.current)
    if (lensRef.current) lensRef.current.hidden = true
    if (monoRef.current) monoRef.current.hidden = true
  }

  return (
    <div className="hx-portrait">
      <div className="hx-canvas-wrap" onPointerMove={onMove} onPointerLeave={onLeave}>
        <DitherField />
        {/* first paint and no-JS: the default render, pre-dithered at build time, one per theme */}
        {/* eslint-disable-next-line @next/next/no-img-element -- 4 KB pixel art; next/image would resample it */}
        <img className="hx-fallback hx-fallback-dark" src="/media/portrait-dither-dark.png" alt="" width={W} height={H} hidden={ready} fetchPriority="high" />
        {/* eslint-disable-next-line @next/next/no-img-element -- as above */}
        <img className="hx-fallback hx-fallback-light" src="/media/portrait-dither-light.png" alt="" width={W} height={H} hidden={ready} />
        <canvas
          ref={canvasRef}
          width={W}
          height={H}
          className="hx-canvas"
          role="img"
          aria-label="Portrait of Victor Nwachukwu, dithered in five grey tones over an acid field"
        />
        <canvas ref={monoRef} className="hx-mono-lens" width={HI} height={Math.round((HI * 1241) / 930)} aria-hidden="true" hidden />
        <span className="hx-handle hx-handle-tl" aria-hidden="true" />
        <span className="hx-handle hx-handle-tr" aria-hidden="true" />
        <span className="hx-handle hx-handle-bl" aria-hidden="true" />
        <span className="hx-handle hx-handle-br" aria-hidden="true" />
        <span ref={lensRef} className="hx-lens" aria-hidden="true" hidden style={{ width: `${((LENS * 2) / W) * 100}%` }} />
      </div>

    </div>
  )
}
