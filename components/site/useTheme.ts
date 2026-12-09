import { useSyncExternalStore } from "react"
import { currentTheme, THEME_EVENT, type Theme } from "./theme"

function subscribe(onChange: () => void) {
  window.addEventListener(THEME_EVENT, onChange)
  return () => window.removeEventListener(THEME_EVENT, onChange)
}

// The theme lives on <html data-theme>; the server renders light and the boot
// script corrects it before paint, so client islands read it from the DOM.
export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, currentTheme, () => "light")
}
