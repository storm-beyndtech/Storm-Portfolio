// The homepage reel. Selected work only: recent product captures and published
// research media. No blog covers, flyers or static screenshots. To add an item,
// drop the encoded files in /public/media/clips and append an entry below.
// Width and height are the file's real pixel size; they reserve space so
// nothing shifts.
//
// kind decides the label shown on the slide:
//   "product"   a capture of a live product page or a product recording
//   "research"  media published inside one of the X Articles

export type ReelKind = "product" | "research" | "brand" | "schematic"

export type ReelItem = {
  id: string
  type: "image" | "video"
  src: string // image file, or the H.264 mp4 for video
  webm?: string // optional VP9 source, listed first when present
  poster?: string // required for video
  width: number
  height: number
  kind: ReelKind
  title: string
  caption: string
  href?: string
}

const launchDesk = "https://x.com/rugburn_tm/status/2128889812308357446"

export const reelKindLabel: Record<ReelKind, string> = {
  product: "Product capture",
  research: "Published research",
  brand: "Brand / campaign visual",
  schematic: "Schematic",
}

export const reel: readonly ReelItem[] = [
  {
    id: "rugburn-film",
    type: "video",
    src: "/media/clips/rugburn-film-desktop.mp4",
    webm: "/media/clips/rugburn-film-desktop.webm",
    poster: "/media/clips/rugburn-film-poster.webp",
    width: 1280,
    height: 720,
    kind: "brand",
    title: "Reconstruct the operation",
    caption:
      "Eight-second loop from the rugburn.io homepage hero: funding, timing and behavior rebuilt as one operation. Brand film, not case evidence.",
    href: "https://rugburn.io",
  },
  {
    id: "kylie-exit",
    type: "video",
    src: "/media/clips/kylie-exit-desktop.mp4",
    webm: "/media/clips/kylie-exit-desktop.webm",
    poster: "/media/clips/kylie-exit-poster.webp",
    width: 1920,
    height: 1080,
    kind: "product",
    title: "Every exit, on the record",
    caption:
      "KYLIE workstation: the exit hub behind one casefile, with the address, upstream trace and the operator wallets that reached it in view. Screen recording, muted.",
  },
  {
    id: "rugburn-containers",
    type: "video",
    src: "/media/clips/rugburn-containers-desktop.mp4",
    webm: "/media/clips/rugburn-containers-desktop.webm",
    poster: "/media/clips/rugburn-containers-poster.webp",
    width: 1920,
    height: 950,
    kind: "product",
    title: "Containment, plotted",
    caption:
      "Token containment map on rugburn.io/dashboard: plotted supply, score bands and casefile entry in one view. Screen recording, muted.",
    href: "https://rugburn.io",
  },
  {
    id: "seametry-hall",
    type: "video",
    src: "/media/clips/seametry-hall-desktop.mp4",
    webm: "/media/clips/seametry-hall-desktop.webm",
    poster: "/media/clips/seametry-hall-poster.webp",
    width: 1280,
    height: 630,
    kind: "product",
    title: "Open AP ETFs",
    caption: "seametry.xyz homepage, with the Hall drawn in 3D. Screen recording, 12s loop.",
    href: "https://seametry.xyz",
  },
  {
    id: "kylie-corrections",
    type: "video",
    src: "/media/clips/kylie-corrections-desktop.mp4",
    webm: "/media/clips/kylie-corrections-desktop.webm",
    poster: "/media/clips/kylie-corrections-poster.webp",
    width: 1920,
    height: 950,
    kind: "product",
    title: "The record changes",
    caption:
      "KYLIE workstation: corrections to a Rugburn casefile, each one showing what was believed and what replaced it. Screen recording, muted.",
  },
  {
    id: "rugburn-operators",
    type: "video",
    src: "/media/clips/rugburn-operators-desktop.mp4",
    webm: "/media/clips/rugburn-operators-desktop.webm",
    poster: "/media/clips/rugburn-operators-poster.webp",
    width: 1920,
    height: 950,
    kind: "product",
    title: "One deployer, every launch",
    caption:
      "Operator record on rugburn.io/dashboard: rug rate, confirmed drains, taken floor and unresolved method. Screen recording, muted.",
    href: "https://rugburn.io",
  },
  {
    id: "seametry-register",
    type: "video",
    src: "/media/clips/seametry-register-desktop.mp4",
    webm: "/media/clips/seametry-register-desktop.webm",
    poster: "/media/clips/seametry-register-poster.webp",
    width: 1280,
    height: 630,
    kind: "product",
    title: "The Alloy register",
    caption: "Seametry app, dark theme: the register of recorded Alloys. Screen recording, 10s loop.",
    href: "https://seametry.xyz",
  },
  {
    id: "rasman-ambient",
    type: "video",
    src: "/media/clips/rasman-ambient-desktop.mp4",
    webm: "/media/clips/rasman-ambient-desktop.webm",
    poster: "/media/clips/rasman-ambient-poster.webp",
    width: 1920,
    height: 1080,
    kind: "product",
    title: "Rasman, in motion",
    caption: "Interface ambience from the Rasman storefront. Screen recording, 20s loop.",
  },
  {
    id: "seametry-melt",
    type: "video",
    src: "/media/clips/seametry-melt-desktop.mp4",
    webm: "/media/clips/seametry-melt-desktop.webm",
    poster: "/media/clips/seametry-melt-poster.webp",
    width: 1280,
    height: 630,
    kind: "product",
    title: "A basket holding, ready to melt",
    caption: "Per-constituent shares and the Melt share action on a Seametry basket holding. Screen recording, 9s loop.",
    href: "https://seametry.xyz",
  },
  {
    id: "seametry-light",
    type: "video",
    src: "/media/clips/seametry-light-desktop.mp4",
    webm: "/media/clips/seametry-light-desktop.webm",
    poster: "/media/clips/seametry-light-poster.webp",
    width: 1280,
    height: 630,
    kind: "product",
    title: "Open AP ETFs, light theme",
    caption: "seametry.xyz homepage in the light theme, with the Hall drawn in 3D. Screen recording, 8s loop.",
    href: "https://seametry.xyz",
  },
  {
    id: "seametry-allocation",
    type: "video",
    src: "/media/clips/seametry-allocation-desktop.mp4",
    webm: "/media/clips/seametry-allocation-desktop.webm",
    poster: "/media/clips/seametry-allocation-poster.webp",
    width: 1280,
    height: 630,
    kind: "product",
    title: "Buying an allocation on mainnet",
    caption: "Constituents selected, quoted and bought through Jupiter in the Seametry web app. Screen recording, 12s loop.",
    href: "https://seametry.xyz",
  },
  {
    id: "launchdesk-money",
    type: "video",
    src: "/media/clips/launchdesk-money-desktop.mp4",
    webm: "/media/clips/launchdesk-money-desktop.webm",
    poster: "/media/clips/launchdesk-money-poster.webp",
    width: 1280,
    height: 720,
    kind: "research",
    title: "Where the money goes",
    caption: "Animated funding chart from the launch desk X Article, 4 Dec 2026.",
    href: launchDesk,
  },
]
