import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono, Geist_Pixel } from "next/font/google"
import Interactions from "@/components/archive/Interactions"
import SiteFooter from "@/components/site/SiteFooter"
import SiteHeader from "@/components/site/SiteHeader"
import { themeBootScript } from "@/components/site/theme"
import { profile } from "@/content/profile"
import { getSiteUrl } from "@/lib/site-url"
import "./globals.css"
import "./archive.css"
import "./case.css"
import "./system.css"

// One superfamily, three voices: Geist reads, Geist Mono carries data and
// provenance, Geist Pixel is the display voice for names and numbers. Its ELSH
// axis (element shape) is animated on hover. No fourth face.
const geist = Geist({ subsets: ["latin"], variable: "--font-sans", display: "swap" })
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" })
const pixel = Geist_Pixel({ subsets: ["latin"], variable: "--font-display", display: "swap", weight: "variable", axes: ["ELSH"], adjustFontFallback: false })
const siteUrl = getSiteUrl()

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Storm / Victor Nwachukwu · On-Chain Investigator & Software Engineer",
    template: "%s · Storm",
  },
  description: "Victor Nwachukwu builds financial infrastructure end to end and investigates how money moves on-chain, from backend services and transaction flows to the interfaces people trust. Founder of Rugburn and Seametry.",
  applicationName: "Storm Portfolio",
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  icons: { icon: "/favicon.svg" },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    title: "Storm / Victor Nwachukwu",
    description: "Financial systems and forensic depth. Financial infrastructure built end to end, and on-chain investigation from backend services to the interfaces people trust. Founder of Rugburn and Seametry.",
    siteName: "Storm Portfolio",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Storm / Victor Nwachukwu, financial systems and forensic depth" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Storm / Victor Nwachukwu",
    description: "Financial systems and forensic depth. Financial infrastructure built end to end, and on-chain investigation from backend services to the interfaces people trust. Founder of Rugburn and Seametry.",
    images: ["/opengraph-image"],
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light dark",
  themeColor: "#f3f2ec",
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    alternateName: profile.mark,
    url: siteUrl,
    jobTitle: profile.role,
    email: `mailto:${profile.email}`,
    sameAs: [profile.links.github, profile.links.behance, profile.links.x, profile.links.telegram, profile.links.whatsapp].filter((url) => url.startsWith("http")),
    knowsAbout: ["Software engineering", "Product design", "Data systems", "Behavioral intelligence", "Financial systems"],
  }

  // data-theme is set before paint by the boot script, so the server value may differ
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning className={`${geist.variable} ${geistMono.variable} ${pixel.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      </head>
      <body>
        <a className="skip-link ar-skip" href="#main-content">Skip to content</a>
        <Interactions />
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  )
}
