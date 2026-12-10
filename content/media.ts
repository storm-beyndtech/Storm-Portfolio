// Video catalogue. Every clip is encoded from its highest-resolution source:
// H.264 (CRF 19, preset slow, +faststart) and VP9 WebM, plus a native poster.
// A 1080p source also gets a 720p mobile rendition served through <source media>;
// 720p-native captures are never upscaled.

export type ClipSource = { mp4: string; webm?: string }

export type Clip = {
  width: number
  height: number
  poster: string
  mp4: string
  webm?: string
  mobile?: ClipSource
}

const base = "/media/clips"

const clip = (id: string, width: number, height: number, mobile = false): Clip => ({
  width,
  height,
  poster: `${base}/${id}-poster.webp`,
  mp4: `${base}/${id}-desktop.mp4`,
  webm: `${base}/${id}-desktop.webm`,
  ...(mobile
    ? { mobile: { mp4: `${base}/${id}-mobile.mp4`, webm: `${base}/${id}-mobile.webm` } }
    : {}),
})

export const clips = {
  "rugburn-film": clip("rugburn-film", 1280, 720),
  "rugburn-containers": clip("rugburn-containers", 1920, 950, true),
  "rugburn-operators": clip("rugburn-operators", 1920, 950, true),
  "kylie-trace": clip("kylie-trace", 1920, 950, true),
  "kylie-corrections": clip("kylie-corrections", 1920, 950, true),
  "kylie-exit": clip("kylie-exit", 1920, 1080, true),
  "seametry-hall": clip("seametry-hall", 1280, 630),
  "seametry-light": clip("seametry-light", 1280, 630),
  "seametry-register": clip("seametry-register", 1280, 630),
  "seametry-melt": clip("seametry-melt", 1280, 630),
  "seametry-allocation": clip("seametry-allocation", 1280, 630),
  "seametry-issuer": clip("seametry-issuer", 1280, 630),
  "launchdesk-money": clip("launchdesk-money", 1280, 720),
  "launchdesk-ahead": clip("launchdesk-ahead", 1280, 720),
  "launchdesk-slot": clip("launchdesk-slot", 1280, 720),
  "rasman-ambient": clip("rasman-ambient", 1920, 1080, true),
} as const satisfies Record<string, Clip>

export type ClipId = keyof typeof clips
