// Gray-Scott reaction-diffusion on a torus (so the tile repeats seamlessly),
// embossed into a relief texture: highlight and shadow as separate alpha.
// Run: node scripts/skin.mjs (about 40 s). Writes public/media/skin/*.webp.
import { createRequire } from "module"
import { fileURLToPath } from "url"
const root = fileURLToPath(new URL("..", import.meta.url))
const sharp = createRequire(root + "package.json")("sharp")
const out = process.argv[2] || root + "public/media/skin"

function simulate(N, F, k, iters, seed) {
  let rnd = seed
  const rand = () => ((rnd = (rnd * 1664525 + 1013904223) >>> 0) / 4294967296)
  let U = new Float32Array(N * N).fill(1)
  let V = new Float32Array(N * N)
  for (let s = 0; s < 140; s++) {
    const cx = Math.floor(rand() * N), cy = Math.floor(rand() * N), r = 2 + Math.floor(rand() * 4)
    for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) {
      const i = ((cy + y + N) % N) * N + ((cx + x + N) % N)
      U[i] = 0.5; V[i] = 0.25 + rand() * 0.1
    }
  }
  let U2 = new Float32Array(N * N), V2 = new Float32Array(N * N)
  const Du = 0.2097, Dv = 0.105
  for (let t = 0; t < iters; t++) {
    for (let y = 0; y < N; y++) {
      const ym = ((y - 1 + N) % N) * N, y0 = y * N, yp = ((y + 1) % N) * N
      for (let x = 0; x < N; x++) {
        const xm = (x - 1 + N) % N, xp = (x + 1) % N
        const i = y0 + x
        const u = U[i], v = V[i]
        const lu = 0.2 * (U[y0 + xm] + U[y0 + xp] + U[ym + x] + U[yp + x]) + 0.05 * (U[ym + xm] + U[ym + xp] + U[yp + xm] + U[yp + xp]) - u
        const lv = 0.2 * (V[y0 + xm] + V[y0 + xp] + V[ym + x] + V[yp + x]) + 0.05 * (V[ym + xm] + V[ym + xp] + V[yp + xm] + V[yp + xp]) - v
        const uvv = u * v * v
        U2[i] = u + Du * lu - uvv + F * (1 - u)
        V2[i] = v + Dv * lv + uvv - (F + k) * v
      }
    }
    ;[U, U2] = [U2, U]; [V, V2] = [V2, V]
  }
  return V
}

async function render(name, V, N, scale, theme) {
  // upscale V bicubically on the torus by rendering a 3x3 tiled field and cropping
  const S = N * scale
  const raw = Buffer.alloc(N * N)
  let mx = 0
  for (const v of V) mx = Math.max(mx, v)
  for (let i = 0; i < N * N; i++) raw[i] = Math.round((V[i] / mx) * 255)
  const tiled = Buffer.alloc(9 * N * N)
  for (let ty = 0; ty < 3; ty++) for (let y = 0; y < N; y++) for (let tx = 0; tx < 3; tx++)
    raw.copy(tiled, ((ty * N + y) * 3 * N) + tx * N, y * N, y * N + N)
  const big = await sharp(tiled, { raw: { width: 3 * N, height: 3 * N, channels: 1 } })
    .resize(3 * S, 3 * S, { kernel: "cubic" })
    .extract({ left: S, top: S, width: S, height: S })
    .extractChannel(0).raw().toBuffer()
  const h = (x, y) => big[((y + S) % S) * S + ((x + S) % S)] / 255
  const px = Buffer.alloc(S * S * 4)
  const [hr, hg, hb, ha, sr, sg, sb, sa, fr, fg, fb, fa] = theme
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const v = h(x, y)
    // light from the top left
    const slope = (h(x - 1, y - 1) - h(x + 1, y + 1)) * 2.2
    const o = (y * S + x) * 4
    const body = Math.min(Math.max((v - 0.25) * 2, 0), 1) // filled ridge
    let r = fr, g = fg, b = fb, a = fa * body
    if (slope > 0) { const t = Math.min(slope, 1); r = r * (1 - t) + hr * t; g = g * (1 - t) + hg * t; b = b * (1 - t) + hb * t; a = a * (1 - t) + ha * t }
    else { const t = Math.min(-slope, 1); r = r * (1 - t) + sr * t; g = g * (1 - t) + sg * t; b = b * (1 - t) + sb * t; a = a * (1 - t) + sa * t }
    px[o] = r; px[o + 1] = g; px[o + 2] = b; px[o + 3] = Math.round(a * 255)
  }
  await sharp(px, { raw: { width: S, height: S, channels: 4 } }).webp({ quality: 78, alphaQuality: 80, effort: 6 }).toFile(`${out}/${name}.webp`)
}

;(async () => {
  const N = 176
  const t0 = Date.now()
  const coral = simulate(N, 0.037, 0.06, 12000, 7)
  const pores = simulate(N, 0.0300, 0.0620, 12000, 11)
  console.log("sim", Date.now() - t0, "ms")
  // [highlight rgba, shadow rgba, ridge fill rgba]
  const dark = [200, 222, 110, 0.22, 0, 0, 0, 0.55, 152, 173, 57, 0.06]
  const light = [255, 255, 250, 0.85, 70, 84, 18, 0.22, 86, 102, 26, 0.05]
  for (const [name, V] of [["coral", coral], ["pores", pores]]) {
    await render(`${name}-dark`, V, N, 2, dark)
    await render(`${name}-light`, V, N, 2, light)
  }
  console.log("done", Date.now() - t0, "ms")
})()
