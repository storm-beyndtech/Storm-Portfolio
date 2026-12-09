"use client"

import { setTheme, type Theme } from "./theme"
import { useTheme } from "./useTheme"

// Same framed control as the menu button: hairline square, corner handles.
export default function ThemeToggle() {
  const theme = useTheme()

  const next: Theme = theme === "dark" ? "light" : "dark"
  return (
    <button type="button" className="ar-frame-btn ar-theme" onClick={() => setTheme(next)} aria-label={`Switch to ${next} theme`}>
      <span className="ar-frame-h ar-frame-tl" aria-hidden="true" />
      <span className="ar-frame-h ar-frame-tr" aria-hidden="true" />
      <span className="ar-frame-h ar-frame-bl" aria-hidden="true" />
      <span className="ar-frame-h ar-frame-br" aria-hidden="true" />
      <svg width="15" height="15" viewBox="0 0 15 15" aria-hidden="true" focusable="false">
        <circle cx="7.5" cy="7.5" r="6.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M7.5 1.25a6.25 6.25 0 0 1 0 12.5z" fill="currentColor" />
      </svg>
    </button>
  )
}
