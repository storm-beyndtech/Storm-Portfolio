// Build-time fallback for the hero portrait: same tone field and ramps as the
// component (imports components/hero/tones.ts directly), Floyd–Steinberg.
// Run: node scripts/portrait-dither.mjs (Node 22.6+ strips the TypeScript types)
import { createRequire } from "module"
import { pathToFileURL } from "url"
import { fileURLToPath } from "url"
const root = fileURLToPath(new URL("..", import.meta.url))
const sharp = createRequire(root + "/package.json")("sharp")
const { ramps, toneField, hexToRgb } = await import(pathToFileURL(root + "/components/hero/tones.ts").href)
const W = 200, H = Math.round((W * 1241) / 930), MASK = 110
const src = await sharp(root + "/public/media/portrait-cutout.webp").resize(W, H, { fit: "fill" }).ensureAlpha().raw().toBuffer()
const { lum, alpha } = toneField(new Uint8ClampedArray(src), W, H, MASK)
for (const theme of ["dark", "light"]) {
  const tones = ramps[theme].map(hexToRgb), m = tones.length - 1
  const out = Buffer.alloc(W * H * 4)
  const err = Float32Array.from(lum)
  const spread = (x, y, e, w) => { if (x >= 0 && x < W && y < H) err[y * W + x] += e * w }
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x
    if (alpha[i] < MASK) continue
    const idx = Math.min(Math.max(Math.round(err[i] * m), 0), m)
    const e = err[i] - idx / m
    spread(x + 1, y, e, 7 / 16); spread(x - 1, y + 1, e, 3 / 16); spread(x, y + 1, e, 5 / 16); spread(x + 1, y + 1, e, 1 / 16)
    out.set([...tones[idx], 255], i * 4)
  }
  await sharp(out, { raw: { width: W, height: H, channels: 4 } }).png({ compressionLevel: 9 }).toFile(`${root}/public/media/portrait-dither-${theme}.png`)
}
console.log("ok")
