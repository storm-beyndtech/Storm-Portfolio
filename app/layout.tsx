import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono, Martian_Mono } from "next/font/google"
import localFont from "next/font/local"
import SiteFooter from "@/components/site/SiteFooter"
import Interactions from "@/components/archive/Interactions"
import SiteHeader from "@/components/site/SiteHeader"
import { profile } from "@/content/profile"
import { getSiteUrl } from "@/lib/site-url"
import "./globals.css"
import "./archive.css"
import "./case.css"

const geist = Geist({ subsets: ["latin"], variable: "--font-sans", display: "swap" })
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" })
const display = Martian_Mono({ subsets: ["latin"], variable: "--font-display", display: "swap", axes: ["wdth"] })
const hero = localFont({
  src: "./fonts/space-grotesk-latin.woff2",
  variable: "--font-hero",
  display: "swap",
  weight: "300 700",
})
const siteUrl = getSiteUrl()

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Storm / Victor Nwachukwu · On-Chain Investigator & Software Engineer",
    template: "%s · Storm",
  },
  description: "Victor Nwachukwu investigates Solana funding paths and builds the backend and data systems behind the evidence.",
  applicationName: "Storm Portfolio",
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  icons: { icon: "/favicon.svg" },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    title: "Storm / Victor Nwachukwu",
    description: "On-chain investigator and software engineer. Funding-path tracing, evidence and uncertainty on Solana.",
    siteName: "Storm Portfolio",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Storm / Victor Nwachukwu, On-Chain Investigator and Software Engineer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Storm / Victor Nwachukwu",
    description: "On-chain investigator and software engineer. Funding-path tracing, evidence and uncertainty on Solana.",
    images: ["/opengraph-image"],
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark",
  themeColor: [
    { color: "#111111" },
  ],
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

  return (
    <html lang="en" data-theme="dark" className={`${geist.variable} ${geistMono.variable} ${display.variable} ${hero.variable}`}>
      <head>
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
