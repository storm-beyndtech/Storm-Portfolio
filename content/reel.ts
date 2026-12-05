// The homepage reel. Real media only: product captures, published research
// media and Storm's own brand work. To add an item, drop the file in
// /public/work (or /public/media) and append an entry below. Width and height
// are the file's real pixel size; they reserve space so nothing shifts.
//
// kind decides the label shown on the slide:
//   "product"   a capture of a live product page or a product recording
//   "research"  media published inside one of the X Articles
//   "brand"     Rugburn brand and campaign artwork (not case evidence)
//   "schematic" an illustration that is not drawn from real data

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
    src: "/work/rugburn-film-loop.mp4",
    webm: "/work/rugburn-film-loop.webm",
    poster: "/work/rugburn-film-loop-poster.webp",
    width: 1280,
    height: 720,
    kind: "brand",
    title: "Reconstruct the operation",
    caption: "Eight-second loop from the rugburn.io homepage film: a van cut to a face-tracking close-up. Brand film, not case evidence.",
    href: "https://rugburn.io",
  },
  {
    id: "seametry-register",
    type: "video",
    src: "/media/seametry-register.mp4",
    webm: "/media/seametry-register.webm",
    poster: "/media/seametry-register-poster.webp",
    width: 1280,
    height: 720,
    kind: "product",
    title: "The Alloy register",
    caption: "Seametry app, dark theme: the register of recorded Alloys. Screen recording, 10s loop.",
    href: "https://seametry.xyz",
  },
  {
    id: "launchdesk-money",
    type: "video",
    src: "/media/launchdesk-money.mp4",
    poster: "/media/launchdesk-money-poster.webp",
    width: 1280,
    height: 720,
    kind: "research",
    title: "Where the money goes",
    caption: "Animated funding chart from the launch desk X Article, 4 Dec 2026.",
    href: launchDesk,
  },
  {
    id: "rugburn-casefile",
    type: "image",
    src: "/media/rugburn-casefile.webp",
    width: 1600,
    height: 1056,
    kind: "product",
    title: "A public casefile on rugburn.io",
    caption: "Public casefile for Punch on rugburn.io, captured 5 Dec 2026.",
    href: "https://rugburn.io/containment/NV2RYH954cTJ3ckFUpvfqaQXU4ARqqDH3562nFSpump",
  },
  {
    id: "seametry-melt",
    type: "video",
    src: "/media/seametry-melt.mp4",
    poster: "/media/seametry-melt-poster.webp",
    width: 1280,
    height: 720,
    kind: "product",
    title: "Melting basket shares in Seametry",
    caption: "Strike or Melt panel, from Storm's Seametry walkthrough recording.",
    href: "https://seametry.xyz",
  },
  {
    id: "rugburn-smart-money",
    type: "video",
    src: "/work/rugburn-smart-money.mp4",
    webm: "/work/rugburn-smart-money.webm",
    poster: "/work/rugburn-smart-money-poster.webp",
    width: 1156,
    height: 424,
    kind: "product",
    title: "Smart Money map",
    caption: "Top traders by PnL on rugburn.io, drawn as a risk-graded 3D map. Eight seconds from a live-product recording, table cropped out.",
    href: "https://rugburn.io",
  },
  {
    id: "seametry-light",
    type: "video",
    src: "/media/seametry-light.mp4",
    webm: "/media/seametry-light.webm",
    poster: "/media/seametry-light-poster.webp",
    width: 1280,
    height: 720,
    kind: "product",
    title: "Open AP ETFs, light theme",
    caption: "seametry.xyz homepage in the light theme, with the Hall drawn in 3D. Screen recording, 10s loop.",
    href: "https://seametry.xyz",
  },
  {
    id: "rugburn-operation-to-deployer",
    type: "image",
    src: "/work/rugburn-operation-to-deployer.webp",
    width: 1600,
    height: 1616,
    kind: "brand",
    title: "Operation to deployer",
    caption: "Rugburn campaign artwork. Not case evidence.",
  },
  {
    id: "launchdesk-ahead",
    type: "video",
    src: "/media/launchdesk-ahead.mp4",
    poster: "/media/launchdesk-ahead-poster.webp",
    width: 1280,
    height: 720,
    kind: "research",
    title: "Who came out ahead",
    caption: "Realized results chart from the launch desk X Article, 4 Dec 2026.",
    href: launchDesk,
  },
  {
    id: "rugburn-deployers",
    type: "image",
    src: "/media/rugburn-deployers.webp",
    width: 1600,
    height: 1000,
    kind: "product",
    title: "Ranked deployers",
    caption: "Public deployer ranking on rugburn.io, captured 5 Dec 2026.",
    href: "https://rugburn.io/deployers",
  },
  {
    id: "seametry-sell",
    type: "video",
    src: "/media/seametry-sell.mp4",
    poster: "/media/seametry-sell-poster.webp",
    width: 1280,
    height: 720,
    kind: "product",
    title: "Selling an allocation on mainnet",
    caption: "Holdings and sell flow in the Seametry web app. Screen recording.",
    href: "https://seametry.xyz",
  },
  {
    id: "rugburn-watch-it-burn",
    type: "image",
    src: "/work/rugburn-watch-it-burn.webp",
    width: 1600,
    height: 1612,
    kind: "brand",
    title: "Watch it Burn.",
    caption: "Rugburn campaign artwork with the risk tiers. Not case evidence.",
  },
  {
    id: "launchdesk-funding",
    type: "image",
    src: "/media/launchdesk-funding.webp",
    width: 2400,
    height: 1416,
    kind: "research",
    title: "One launch desk, mapped",
    caption: "Funding figure from the launch desk X Article, 4 Dec 2026.",
    href: launchDesk,
  },
  {
    id: "rugburn-augury",
    type: "image",
    src: "/media/rugburn-augury.webp",
    width: 1600,
    height: 1000,
    kind: "product",
    title: "The Augur",
    caption: "Public record of every pre-registered call, misses included. A different model from the v3.3 detector.",
    href: "https://rugburn.io/augury",
  },
  {
    id: "launchdesk-slot",
    type: "video",
    src: "/media/launchdesk-slot.mp4",
    poster: "/media/launchdesk-slot-poster.webp",
    width: 1280,
    height: 720,
    kind: "research",
    title: "Launch-slot buyers",
    caption: "Animated chart from the launch desk X Article, 4 Dec 2026.",
    href: launchDesk,
  },
  {
    id: "rugburn-risk-lab",
    type: "image",
    src: "/work/rugburn-risk-lab-poster.webp",
    width: 1400,
    height: 1710,
    kind: "brand",
    title: "On-Chain Forensics / Risk Lab",
    caption: "Rugburn poster. Brand artwork, not case evidence.",
  },
  {
    id: "seametry-home",
    type: "image",
    src: "/media/seametry-home.webp",
    width: 1600,
    height: 1000,
    kind: "product",
    title: "seametry.xyz",
    caption: "Seametry public homepage, captured 5 Dec 2026.",
    href: "https://seametry.xyz",
  },
  {
    id: "hellbot-cover",
    type: "image",
    src: "/media/hellbot-cover.webp",
    width: 1200,
    height: 480,
    kind: "research",
    title: "The Hellbot Technique",
    caption: "Cover of the X Article, 20 Nov 2026.",
    href: "https://x.com/rugburn_tm/status/2123787202471591969",
  },
  {
    id: "rugburn-mcp",
    type: "image",
    src: "/media/rugburn-mcp.webp",
    width: 1600,
    height: 1000,
    kind: "product",
    title: "Rugburn MCP server docs",
    caption: "Public developer docs on rugburn.io, captured 5 Dec 2026.",
    href: "https://rugburn.io/docs/mcp",
  },
  {
    id: "rugpull-102-cover",
    type: "image",
    src: "/media/rugpull102-cover.webp",
    width: 1200,
    height: 480,
    kind: "research",
    title: "Rugpull 102",
    caption: "Cover of the X Article, 1 Aug 2026.",
    href: "https://x.com/rugburn_tm/status/2083364235153740283",
  },
  {
    id: "rugburn-flyer",
    type: "image",
    src: "/work/rugburn-flyer-diagnosis.webp",
    width: 1600,
    height: 900,
    kind: "brand",
    title: "Get the diagnosis",
    caption: "Rugburn launch flyer. Brand artwork.",
  },
]
