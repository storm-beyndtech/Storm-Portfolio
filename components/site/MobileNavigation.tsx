"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { navigation } from "@/content/profile"
import { cv } from "@/content/archive"

export default function MobileNavigation() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false)
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [])

  return (
    <div className="ar-mobile-nav">
      {/* framed like the portrait: hairline square with corner handles */}
      <button
        type="button"
        className="ar-frame-btn ar-burger"
        aria-expanded={open}
        aria-controls="ar-mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="ar-frame-h ar-frame-tl" aria-hidden="true" />
        <span className="ar-frame-h ar-frame-tr" aria-hidden="true" />
        <span className="ar-frame-h ar-frame-bl" aria-hidden="true" />
        <span className="ar-frame-h ar-frame-br" aria-hidden="true" />
        <span className="ar-burger-lines" aria-hidden="true"><i /><i /><i /></span>
      </button>
      {open ? (
        <nav id="ar-mobile-menu" className="ar-mobile-menu" aria-label="Mobile navigation">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          ))}
          <Link href="/#contact" onClick={() => setOpen(false)}>Start an engagement</Link>
          <a className="ar-mobile-cv" href={cv.investigation.href} download onClick={() => setOpen(false)}>{cv.investigation.label}</a>
          <a className="ar-mobile-cv" href={cv.engineering.href} download onClick={() => setOpen(false)}>{cv.engineering.label}</a>
        </nav>
      ) : null}
    </div>
  )
}
