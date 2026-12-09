export type Theme = "dark" | "light"

export const THEME_KEY = "storm-theme"
export const THEME_EVENT = "storm:theme"

// Light is the house theme. A visitor's own choice (stored) wins; the OS
// preference is not consulted. Runs in <head> before first paint.
export const themeBootScript = `try{var t=localStorage.getItem("${THEME_KEY}");if(t!=="light"&&t!=="dark")t="light";document.documentElement.dataset.theme=t}catch(e){}`

export function currentTheme(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light"
}

export function setTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme
  try {
    window.localStorage.setItem(THEME_KEY, theme)
  } catch {}
  window.dispatchEvent(new CustomEvent(THEME_EVENT, { detail: theme }))
}
