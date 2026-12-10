"use client"

import { useCallback, useEffect, useState } from "react"

// A working miniature of an append-only, hash-chained log. Each entry stores
// sha256(previous hash + payload). Verification recomputes the chain from the
// genesis value, so editing any payload breaks that entry and every entry after.
// Entries are illustrative; real casefiles are redacted by design.

type Entry = { payload: string; hash: string }

const GENESIS = "0".repeat(64)
const EVENTS = [
  "scan.created  token=9xQe…pump  source=webhook",
  "deployer.funded  from=7KzX…a1Fq  sol=12.40",
  "holders.snapshot  top10=61.2%  slot=318204117",
  "liquidity.removed  pool=Ray…v4  share=0.94",
  "score.invalidated  reason=new_evidence",
  "casefile.linked  id=KYLIE-2026-001",
  "exit.observed  to=CEX deposit  sol=44.12",
]

async function sha256(text: string) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text))
  return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, "0")).join("")
}

async function build(payloads: string[]) {
  const out: Entry[] = []
  let prev = GENESIS
  for (const payload of payloads) {
    const hash = await sha256(prev + payload)
    out.push({ payload, hash })
    prev = hash
  }
  return out
}

export default function EvidenceChain() {
  const [entries, setEntries] = useState<Entry[]>([])
  const [valid, setValid] = useState<boolean[]>([])
  const [next, setNext] = useState(4)

  const reset = useCallback(() => {
    build(EVENTS.slice(0, 4)).then((list) => {
      setEntries(list)
      setNext(4)
    })
  }, [])

  useEffect(() => {
    reset()
  }, [reset])

  // verify whenever the log changes
  useEffect(() => {
    let cancelled = false
    ;(async () => {
      const flags: boolean[] = []
      let prev = GENESIS
      for (const entry of entries) {
        const computed = await sha256(prev + entry.payload)
        flags.push(computed === entry.hash)
        prev = computed
      }
      if (!cancelled) setValid(flags)
    })()
    return () => { cancelled = true }
  }, [entries])

  async function append() {
    const prev = entries.at(-1)?.hash ?? GENESIS
    const payload = EVENTS[next % EVENTS.length]
    const hash = await sha256(prev + payload)
    setEntries((list) => [...list, { payload, hash }].slice(-7))
    setNext((n) => n + 1)
  }

  function edit(index: number, payload: string) {
    setEntries((list) => list.map((entry, i) => (i === index ? { ...entry, payload } : entry)))
  }

  function tamper() {
    if (entries.length < 2) return
    const i = 1
    edit(i, entries[i].payload.replace(/\d/, (d) => String((Number(d) + 1) % 10)))
  }

  const brokenAt = valid.indexOf(false)
  const ok = entries.length > 0 && brokenAt === -1

  return (
    <div className="lb-window">
      <div className="lb-bar">
        <span className="lb-dots" aria-hidden="true"><i /><i /><i /></span>
        <span className="lb-mono">evidence.log</span>
        <span className="lb-mono lb-dim">sha-256 · append-only</span>
      </div>
      <ol className="lb-log" aria-label="Evidence log entries. Each payload is editable.">
        {entries.map((entry, i) => {
          const good = valid[i] !== false
          return (
            <li key={i} className={good ? "is-ok" : "is-bad"}>
              <span className="lb-mono lb-dim lb-n">{String(i).padStart(2, "0")}</span>
              <input
                className="lb-mono lb-payload"
                value={entry.payload}
                onChange={(e) => edit(i, e.target.value)}
                aria-label={`Entry ${i} payload`}
                spellCheck={false}
              />
              <span className="lb-mono lb-hash" title={entry.hash}>
                <span className="lb-dim">{i === 0 ? GENESIS.slice(0, 6) : entries[i - 1].hash.slice(0, 6)} →</span> {entry.hash.slice(0, 10)}
              </span>
              <span className="lb-mono lb-state">{good ? "ok" : "mismatch"}</span>
            </li>
          )
        })}
      </ol>
      <div className="lb-foot">
        <p className={`lb-mono lb-verdict ${ok ? "is-ok" : "is-bad"}`} aria-live="polite">
          <i aria-hidden="true" />
          {entries.length === 0 ? "Building chain…" : ok ? `Chain valid · ${entries.length} entries` : `Chain broken at entry ${String(brokenAt).padStart(2, "0")}; ${entries.length - brokenAt} entries no longer verify`}
        </p>
        <div className="lb-actions">
          <button type="button" className="lb-mono" onClick={append}>Append</button>
          <button type="button" className="lb-mono" onClick={tamper} disabled={entries.length < 2}>Tamper with 01</button>
          <button type="button" className="lb-mono" onClick={reset}>Reset</button>
        </div>
      </div>
    </div>
  )
}
