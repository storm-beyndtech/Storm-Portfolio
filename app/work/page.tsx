import type { Metadata } from "next"
import Link from "next/link"
import { NextIcon } from "@/components/archive/Icons"
import { workIndex } from "@/content/case-studies"

export const metadata: Metadata = {
  title: "Selected work",
  description:
    "Selected systems and product work by Victor Nwachukwu: on-chain investigation, tokenized financial infrastructure, social product systems and earlier source-audited products.",
  alternates: { canonical: "/work" },
}

export default function WorkPage() {
  return (
    <main id="main-content" className="ar-main wk-page">
      <header className="ar-section wk-hero">
        <div className="wk-hero-inner">
          <p className="ar-mono ar-muted">Work / index</p>
          <h1 className="wk-title">Selected systems.</h1>
          <p className="wk-standfirst">
            Four flagships in production or active build, three earlier products retained as range. Every claim is
            tied to published figures or behaviour verified in the source.
          </p>
        </div>
      </header>

      <section className="ar-section wk-list" aria-labelledby="wk-list-title">
        <div className="wk-list-head">
          <p className="ar-mono ar-muted" id="wk-list-title">Case studies / 01–A3</p>
          <p className="ar-mono ar-muted">Deep dives and source audits</p>
        </div>
        <ol>
          {workIndex.map((project) => (
            <li key={project.href}>
              <Link href={project.href}>
                <span className="ar-mono wk-index">{project.index}</span>
                <strong className="wk-name">{project.name}</strong>
                <span className="wk-line">{project.line}</span>
                <span className="ar-mono wk-meta">{project.kind} · {project.status}</span>
                <NextIcon />
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="ar-section wk-early" aria-labelledby="wk-early-title">
        <div className="wk-early-inner" id="bleenk">
          <p className="ar-mono ar-muted" id="wk-early-title">Early exploration</p>
          <h2>Bleenk</h2>
          <p>
            An earlier exploration of legible transaction state and payment trust, kept in context as a record of
            range rather than current production proof.
          </p>
        </div>
      </section>
    </main>
  )
}
