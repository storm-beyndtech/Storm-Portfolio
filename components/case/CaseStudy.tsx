import Image from "next/image"
import Link from "next/link"
import AutoVideo from "@/components/archive/AutoVideo"
import { ExternalIcon, NextIcon } from "@/components/archive/Icons"
import type { CaseBlock, CaseMedia, CaseMetric, CaseSection, CaseStudyData } from "@/content/case-studies"

function Media({ items, layout = "pair" }: { items: CaseMedia[]; layout?: "lead" | "pair" | "stack" }) {
  return (
    <div className={`cs-media cs-media-${layout}`}>
      {items.map((item) => {
        const tall = item.type === "image" && item.height / item.width > 2
        return (
          <figure key={item.type === "image" ? item.src : item.clip} className="cs-figure">
            {item.type === "image" ? (
              <div className={`cs-frame${tall ? " cs-frame-scroll" : ""}`} {...(tall ? { tabIndex: 0, role: "region", "aria-label": "Scrollable capture" } : {})}>
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  sizes={item.sizes ?? "(min-width: 1024px) 62vw, 100vw"}
                  quality={82}
                />
              </div>
            ) : (
              <AutoVideo clip={item.clip} label={item.caption} className="cs-frame" toggle={false} />
            )}
            <figcaption className="ar-mono">{item.caption}</figcaption>
          </figure>
        )
      })}
    </div>
  )
}

function Diagram({ label, nodes, legend }: { label: string; nodes: { label: string; detail: string; state?: "implemented" | "planned" }[]; legend?: boolean }) {
  return (
    <figure className="cs-diagram">
      <figcaption className="ar-mono ar-muted">{label}</figcaption>
      <ol>
        {nodes.map((node) => (
          <li key={node.label} data-state={node.state}>
            <span className="ar-mono">{node.label}</span>
            <strong>{node.detail}</strong>
          </li>
        ))}
      </ol>
      {legend ? (
        <p className="cs-legend ar-mono">
          <span><i data-tone="implemented" />Implemented in the prototype</span>
          <span><i data-tone="planned" />Planned boundary</span>
        </p>
      ) : null}
    </figure>
  )
}

function Block({ block }: { block: CaseBlock }) {
  switch (block.kind) {
    case "lede":
      return <p className="cs-lede">{block.text}</p>
    case "prose":
      return (
        <div className="cs-prose">
          {block.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      )
    case "bullets":
      return (
        <ul className={`cs-bullets${block.numbered ? " is-numbered" : ""}`}>
          {block.items.map((item, i) => (
            <li key={item}>
              {block.numbered ? <span className="ar-mono">{String(i + 1).padStart(2, "0")}</span> : null}
              <p>{item}</p>
            </li>
          ))}
        </ul>
      )
    case "panels":
      return (
        <div className="cs-panels">
          {block.items.map((item) => (
            <section key={item.label} className="cs-panel">
              <p className="ar-mono ar-muted">{item.label}</p>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </section>
          ))}
        </div>
      )
    case "note":
      return (
        <aside className="cs-note">
          <p className="ar-mono cs-note-code">{block.code}</p>
          <h3>{block.title}</h3>
          <p>{block.text}</p>
        </aside>
      )
    case "diagram":
      return <Diagram label={block.label} nodes={block.nodes} legend={block.legend} />
    case "media":
      return <Media items={block.items} layout={block.layout} />
    case "ledger":
      return (
        <dl className="cs-ledger">
          {block.rows.map((row) => (
            <div key={row.label}>
              <dt className="ar-mono ar-muted">{row.label}</dt>
              <dd className="ar-mono cs-ledger-value">{row.value}</dd>
              <dd className="cs-ledger-text">{row.text}</dd>
            </div>
          ))}
        </dl>
      )
    case "table":
      return (
        <div className="cs-table" role="region" aria-label={block.caption ?? "Table"} tabIndex={0}>
          <table>
            <thead>
              <tr>{block.head.map((cell) => <th key={cell} scope="col">{cell}</th>)}</tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row.cells[0]}>
                  {row.cells.map((cell, i) => (i === 0 ? <th key={cell} scope="row">{cell}</th> : <td key={cell}>{cell}</td>))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    case "source":
      return <p className="cs-source ar-mono">{block.text}</p>
  }
}

function Metrics({ items }: { items: CaseMetric[] }) {
  return (
    <div className="cs-metrics">
      {items.map((item) => (
        <div key={item.label} data-risk={item.risk ? "" : undefined}>
          <p className="cs-metric-value ar-mono">{item.value}</p>
          <p className="cs-metric-label ar-mono">{item.label}</p>
          {item.detail ? <p className="cs-metric-detail">{item.detail}</p> : null}
        </div>
      ))}
    </div>
  )
}

function Section({ section }: { section: CaseSection }) {
  return (
    <section className="cs-section" aria-labelledby={`cs-${section.index}-${section.title.replace(/\W+/g, "-").toLowerCase()}`}>
      <header className="cs-section-head">
        <p className="ar-mono ar-muted">{section.index} / {section.eyebrow}</p>
        <h2 id={`cs-${section.index}-${section.title.replace(/\W+/g, "-").toLowerCase()}`}>{section.title}</h2>
      </header>
      <div className="cs-blocks">
        {section.blocks.map((block, i) => <Block key={`${section.index}-${block.kind}-${i}`} block={block} />)}
      </div>
    </section>
  )
}

export default function CaseStudy({ data }: { data: CaseStudyData }) {
  return (
    <main id="main-content" className="ar-main cs-page">
      <header className="ar-section cs-hero">
        <div className="cs-hero-inner">
          <p className="ar-mono ar-muted">{data.index} / {data.kind}</p>
          <h1 className="cs-title">{data.title}</h1>
          <p className="cs-headline">{data.headline}</p>
          <div className="cs-hero-grid">
            <p className="cs-summary">{data.summary}</p>
            <div className="cs-hero-side">
              <p className="ar-mono ar-muted cs-status">{data.status}</p>
              {data.ownership ? <p className="cs-ownership">{data.ownership}</p> : null}
              {data.links.length ? (
                <p className="ar-links cs-links">
                  {data.links.map((link) =>
                    link.external ? (
                      <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                        {link.label} <ExternalIcon />
                      </a>
                    ) : (
                      <Link key={link.href} href={link.href}>
                        {link.label}
                      </Link>
                    ),
                  )}
                </p>
              ) : null}
            </div>
          </div>
          <Metrics items={data.metrics} />
        </div>
      </header>

      {data.sections.map((section) => <Section key={section.index} section={section} />)}

      <nav className="ar-section cs-next" aria-label="Next case study">
        <Link href={data.next.href}>
          <span className="ar-mono ar-muted">{data.next.label}</span>
          <strong>{data.next.title}</strong>
          <NextIcon />
        </Link>
      </nav>
    </main>
  )
}
