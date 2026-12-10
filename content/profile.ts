export const profile = {
  name: "Victor Nwachukwu",
  mark: "STORM",
  role: "On-Chain Investigator & Software Engineer",
  statement: "I investigate on-chain activity and build the systems that keep the evidence.",
  description:
    "I trace funding paths on Solana, check every figure against a second data source, and publish each case with its evidence and its limits. I also build the backend, data and product systems behind it.",
  availability: "Available for remote on-chain investigation and engineering roles",
  location: "Port Harcourt, Nigeria · Remote / global",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "storm@beyndtech.com",
  resume: "/Victor_Nwachukwu_Investigator_CV.pdf",
  links: {
    github: process.env.NEXT_PUBLIC_GITHUB_URL?.trim() || "https://github.com/storm-beyndtech",
    discord: process.env.NEXT_PUBLIC_DISCORD_URL?.trim() || "/contact?intent=other&channel=discord",
    x: process.env.NEXT_PUBLIC_TWITTER_URL?.trim() || "https://x.com/rugburn_tm",
    telegram: process.env.NEXT_PUBLIC_TELEGRAM_URL?.trim() || "/contact?intent=other&channel=telegram",
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_URL?.trim() || "/contact?intent=other&channel=whatsapp",
    behance: process.env.NEXT_PUBLIC_BEHANCE_URL?.trim() || "https://www.behance.net/bigstorm-beyndtech",
    writing: process.env.NEXT_PUBLIC_BLOG_URL?.trim() || "https://medium.com/@beyndtech",
  },
} as const

export const navigation = [
  { label: "Work", href: "/#work" },
  { label: "Investigations", href: "/#research" },
  { label: "Engagements", href: "/#engagements" },
  { label: "About", href: "/about" },
] as const
export const evidence = [
  { value: "42,000+", label: "Forensic scans" },
  { value: "2,400+", label: "Deployer profiles" },
  { value: "700+", label: "Mapped deployer edges" },
  { value: "2,800+", label: "Alerts raised" },
] as const
