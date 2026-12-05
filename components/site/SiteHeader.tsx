import Link from "next/link"
import { navigation, profile } from "@/content/profile"
import MobileNavigation from "./MobileNavigation"

export default function SiteHeader() {
  return (
    <header className="ar-header">
      <div className="ar-header-inner">
        <Link className="ar-mark" href="/" aria-label="Storm, Victor Nwachukwu: home">
          <span>{profile.mark}</span>
          <span className="ar-mark-sep" aria-hidden="true">/</span>
          <span className="ar-mark-name">{profile.name.toUpperCase()}</span>
        </Link>
        <nav className="ar-nav" aria-label="Primary navigation">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href}>{item.label}</Link>
          ))}
        </nav>
        <MobileNavigation />
      </div>
    </header>
  )
}
