import type { Theme } from "@/components/site/theme"

// Neutral five-tone ramps for the dithered portrait, one per theme. Colour stays
// out of the skin: acid belongs to the frame and the interface, not the face.
// The darkest dark-theme tone sits just above the page so the cap keeps its edge.
export const ramps: Record<Theme, readonly string[]> = {
  dark: ["#181816", "#363631", "#64635c", "#a09f97", "#e6e5dd"],
  light: ["#161614", "#3c3b36", "#6d6c65", "#a9a89f", "#fcfbf7"],
}

export function hexToRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

/**
 * Turns RGBA pixels into a 0..1 tone field ready to dither.
 * - Red-filter mix (as in black-and-white film): skin opens up, the blue cap darkens.
 * - Levels and histogram equalisation measured on the subject only, blended
 *   half and half so the white shirt cannot crush the face.
 * - Local contrast against a masked box mean (11px at 200 wide, scaled with
 *   the width) keeps eyes, glasses and mouth.
 * Kept in step with the build-time fallback render (portrait-dither-*.png).
 */
export function toneField(px: Uint8ClampedArray, w: number, h: number, mask: number) {
  const n = w * h
  const raw = new Float32Array(n)
  const alpha = new Uint8ClampedArray(n)
  const hist = new Uint32Array(256)
  let count = 0
  for (let i = 0; i < n; i++) {
    raw[i] = (0.62 * px[i * 4] + 0.32 * px[i * 4 + 1] + 0.06 * px[i * 4 + 2]) / 255
    alpha[i] = px[i * 4 + 3]
    if (alpha[i] >= mask) {
      hist[Math.min(255, Math.floor(raw[i] * 255))]++
      count++
    }
  }
  const cdf = new Float32Array(256)
  let acc = 0
  for (let v = 0; v < 256; v++) {
    acc += hist[v]
    cdf[v] = acc / (count || 1)
  }
  const pick = (q: number) => {
    for (let v = 0; v < 256; v++) if (cdf[v] >= q) return v / 255
    return 1
  }
  const lo = pick(0.01)
  const hi = pick(0.99)
  const base = new Float32Array(n)
  for (let i = 0; i < n; i++) {
    const lin = Math.min(Math.max((raw[i] - lo) / (hi - lo || 1), 0), 1)
    const eq = cdf[Math.min(255, Math.floor(raw[i] * 255))]
    base[i] = Math.pow(0.5 * eq + 0.5 * lin, 0.95)
  }
  // masked box mean via summed-area tables
  const W1 = w + 1
  const sat = new Float64Array(W1 * (h + 1))
  const cnt = new Float64Array(W1 * (h + 1))
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = y * w + x
      const on = alpha[i] >= mask ? 1 : 0
      const s = (y + 1) * W1 + x + 1
      sat[s] = base[i] * on + sat[s - 1] + sat[s - W1] - sat[s - W1 - 1]
      cnt[s] = on + cnt[s - 1] + cnt[s - W1] - cnt[s - W1 - 1]
    }
  }
  const R = Math.max(2, Math.round((5 * w) / 200))
  const lum = new Float32Array(n)
  for (let y = 0; y < h; y++) {
    const a = Math.max(0, y - R) * W1
    const b = Math.min(h, y + R + 1) * W1
    for (let x = 0; x < w; x++) {
      const x0 = Math.max(0, x - R)
      const x1 = Math.min(w, x + R + 1)
      const c = cnt[b + x1] - cnt[b + x0] - cnt[a + x1] + cnt[a + x0]
      const s = sat[b + x1] - sat[b + x0] - sat[a + x1] + sat[a + x0]
      const i = y * w + x
      const mean = c ? s / c : base[i]
      lum[i] = Math.min(Math.max(base[i] + 0.8 * (base[i] - mean), 0), 1)
    }
  }
  return { lum, alpha }
}
