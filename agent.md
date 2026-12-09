# Agent notes

## Non-negotiable architecture

- Preserve Next.js 16.1.6 and the App Router.
- Keep Server Components as the default.
- Do not add `use client` to page roots.
- Keep interactivity inside small client islands.
- Use `next/image` for public imagery.
- Respect reduced motion and visible focus.

## Design system

`app/globals.css` defines the semantic theme contract:

- surfaces: canvas, subtle, well, raised, overlay
- text: primary, secondary, tertiary
- borders: subtle, default, interactive
- brand: accent, hover, quiet
- interaction: focus ring
- status: positive, warning, critical, unknown

Components consume semantic roles. Theme-specific raw color values belong only in the token mappings. Status colors must not become decorative chrome.

The visual direction is technical and slightly uneasy: signal out of noise, on an alien skin. `app/system.css` sits on top of `archive.css` and owns the tokens.

- One accent, acid `#98AD39`, in a light theme (the default, whatever the OS prefers) and a dark one (`data-theme` on `<html>`; a stored choice wins; set before paint by `components/site/theme.ts`, toggled by `ThemeToggle`, read in client islands with `useTheme`). Use `--ar-signal` for acid fills (text on it is `--ar-on-signal`) and `--ar-acc` for acid text and hairlines: it darkens to `#56661a` in the light theme because `#98AD39` is only about 2.2:1 on paper. Never use either for status. There is no palette switcher.
- Type is one superfamily and nothing else: Geist (reading, UI), Geist Mono (labels, data, provenance), Geist Pixel (display: the hero word, system names, numbers, the footer wordmark; its ELSH axis animates on hover). Keep sizes few: mono labels at 11px caps, body at 15 to 16px, headings at 20 to 40px. Display sizes are for the hero line, system names and the footer only.
- Surfaces carry two reaction-diffusion membranes (`public/media/skin/`, grown by `scripts/skin.mjs`): coral (labyrinth) for cards and the footer, and pores for the page, the reel and hover states. They are static tiles under a veil of the surface colour. Text sits on solid ground or a heavy veil, never on the full-strength skin.
- The hero has no skin and no ASCII. Its one moving element is `components/hero/DitherField.tsx`: a slow acid field, Bayer-dithered on the portrait's 200-pixel grid, behind the cutout and inside the frame (20fps, paused off screen, still under reduced motion). The portrait itself (`DitherPortrait.tsx`, tone field in `tones.ts`) is Floyd–Steinberg only, drawn once per theme; its lens is a circular clip over a higher-resolution black-and-white render built in idle time. Nothing follows the cursor.
- The reel plays only the active slide. Do not add fullscreen cursor effects, random glitches, decorative WebGL, blend modes, backdrop filters, or ambient animation loops.

## Product truth

- Rugburn source: `../RUGBURN` (read-only reference)
- VŒID source: `../VOID` (read-only reference)
- Nakupenda source: `../Micro-Systems` (read-only reference)

Re-check these repositories before changing product claims. Never expose proprietary Rugburn scoring, policy, calibration thresholds, or private operational data.

## Public identity

Verified contact and profile links are resolved in `content/profile.ts` from `NEXT_PUBLIC_*` deployment variables with reviewed public fallbacks. Missing Discord or Telegram URLs must route to the context-aware contact form, never to a fake profile.

## Verification

Before handoff:

```bash
npm run typecheck
npm run lint
npm run build
git diff --check
```

Then run the production server and inspect both themes at 375, 390, 768, 1024, 1280, and 1440 pixels. If browser tooling is unavailable, state that visual review is incomplete and provide the exact routes and states for a human eyeball pass.
