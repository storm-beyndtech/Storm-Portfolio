import Link from "next/link"
import { FaLinkedinIn } from "react-icons/fa6"
import { SiGithub, SiX } from "react-icons/si"
import { profile } from "@/content/profile"

export const socials = [
  { label: "GitHub", href: profile.links.github, Icon: SiGithub },
  { label: "X", href: "https://x.com/rugburn_tm", Icon: SiX },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/storm-beyndtech/", Icon: FaLinkedinIn },
] as const

export function SocialIcons() {
  return (
    <span className="ar-icons">
      {socials.map(({ label, href, Icon }) => (
        <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} title={label}>
          <Icon aria-hidden="true" />
        </a>
      ))}
    </span>
  )
}

export default function SiteFooter() {
  return (
    <footer className="ar-footer">
      <div className="ar-footer-inner">
        <p className="ar-footer-word" aria-hidden="true">Storm<span>.</span></p>
        <div className="ar-footer-row">
          <p className="ar-mono ar-muted">© {new Date().getFullYear()} {profile.name} · Port Harcourt, NG · Remote</p>
          <nav className="ar-footer-links" aria-label="Footer links">
            <Link href="/work">All work</Link>
            <Link href="/elsewhere">Elsewhere</Link>
          </nav>
          <SocialIcons />
        </div>
      </div>
    </footer>
  )
}
