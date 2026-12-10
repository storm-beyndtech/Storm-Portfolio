import Link from "next/link"
import { cv } from "@/content/archive"
import { navigation, profile } from "@/content/profile"
import MobileNavigation from "./MobileNavigation"
import ThemeToggle from "./ThemeToggle"

export default function SiteHeader() {
  return (
    <header className="ar-header">
      <div className="ar-header-inner">
        <Link className="ar-mark" href="/" aria-label={`Storm, ${profile.name}: home`}>
          <span className="ar-mark-word">Storm</span>
        </Link>
        <nav className="ar-nav" aria-label="Primary navigation">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href}>{item.label}</Link>
          ))}
          <Link className="ar-nav-cta" href="/#contact">Start an engagement</Link>
          <span className="ar-nav-cv">
            <a className="ar-nav-cv-main" href={cv.investigation.href} download>{cv.investigation.label}</a>
            <a className="ar-nav-cv-alt" href={cv.engineering.href} download>{cv.engineering.label}</a>
          </span>
        </nav>
        <div className="ar-header-tools">
          <ThemeToggle />
          <MobileNavigation />
        </div>
      </div>
    </header>
  )
}
