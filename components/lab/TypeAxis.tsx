"use client"

import { useState } from "react"

// The display voice is Geist Pixel. Its ELSH axis changes the shape of every
// pixel element; this specimen exposes the axis so the type system can be
// played with, not just read about.

export default function TypeAxis() {
  const [elsh, setElsh] = useState(0)
  return (
    <div className="lb-type">
      <div className="lb-specimen" style={{ fontVariationSettings: `"ELSH" ${elsh}` }} aria-hidden="true">
        Aa 0123
      </div>
      <label className="lb-slider">
        <span className="lb-mono">Geist Pixel · ELSH {String(elsh).padStart(3, "0")}</span>
        <input type="range" min={0} max={100} value={elsh} onChange={(e) => setElsh(Number(e.target.value))} />
      </label>
      <dl className="lb-voices">
        <div><dt className="lb-mono lb-dim">Display</dt><dd className="lb-v-pixel">Geist Pixel</dd><dd className="lb-mono lb-dim">names, numbers</dd></div>
        <div><dt className="lb-mono lb-dim">Text</dt><dd className="lb-v-sans">Geist</dd><dd className="lb-mono lb-dim">reading, UI</dd></div>
        <div><dt className="lb-mono lb-dim">Data</dt><dd className="lb-v-mono">Geist Mono</dd><dd className="lb-mono lb-dim">figures, provenance</dd></div>
      </dl>
    </div>
  )
}
