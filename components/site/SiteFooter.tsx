import Link from "next/link"
import { profile } from "@/content/profile"

export default function SiteFooter() {
  return (
    <footer className="ar-footer">
      <div className="ar-footer-inner">
        <p className="ar-mono">{profile.mark} / {profile.name}</p>
        <nav className="ar-footer-links" aria-label="Footer links">
          <a href={profile.links.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://x.com/rugburn_tm" target="_blank" rel="noreferrer">X</a>
          <a href="https://www.linkedin.com/in/storm-beyndtech/" target="_blank" rel="noreferrer">LinkedIn</a>
          <Link href="/elsewhere">Elsewhere</Link>
        </nav>
        <p className="ar-mono ar-muted">Port Harcourt, Nigeria · Remote / Global</p>
      </div>
    </footer>
  )
}
