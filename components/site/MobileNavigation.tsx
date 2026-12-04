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
      <button
        type="button"
        className="ar-menu-button"
        aria-expanded={open}
        aria-controls="ar-mobile-menu"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? "Close" : "Menu"}
      </button>
      {open ? (
        <nav id="ar-mobile-menu" className="ar-mobile-menu" aria-label="Mobile navigation">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          ))}
          <a href={cv.engineering.href} download onClick={() => setOpen(false)}>{cv.engineering.label}</a>
          <a href={cv.investigation.href} download onClick={() => setOpen(false)}>{cv.investigation.label}</a>
        </nav>
      ) : null}
    </div>
  )
}
