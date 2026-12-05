import Link from "next/link"
import { rugburn, seametry } from "@/content/archive"
import AutoVideo from "./AutoVideo"
import Capture from "./Capture"
import FullBleed from "./FullBleed"
import ShowcaseLoops from "./ShowcaseLoops"
import { ExternalIcon, NextIcon } from "./Icons"
import SectionHead from "./SectionHead"
import { ControlsDiagram, IssuanceDiagram, RedemptionDiagram } from "./SeametryDiagrams"

export default function Systems() {
  return (
    <section className="ar-section" id="work" aria-labelledby="systems-title">
      <SectionHead title="Selected systems" id="systems-title" />

      <article className="ar-system ar-rugburn" aria-labelledby="rugburn-title">
        <div className="ar-grid">
          <header className="ar-system-head">
            <p className="ar-mono ar-muted">{rugburn.index} / {rugburn.kind}</p>
            <h3 id="rugburn-title">{rugburn.name}</h3>
            <p className="ar-system-summary">{rugburn.summary}</p>
            <p className="ar-links">
              <a href={rugburn.url} target="_blank" rel="noreferrer">rugburn.io <ExternalIcon /></a>
              <Link href={rugburn.caseStudy}>Case study <NextIcon /></Link>
            </p>
          </header>
          <div className="ar-snapshot">
            <p className="ar-mono ar-muted">{rugburn.snapshotLabel}</p>
            <dl>
              {rugburn.snapshot.map((item) => (
                <div key={item.label} className={`ar-reveal${item.label === "Alerts" ? " is-risk" : ""}`}>
                  <dd className="ar-figure">{item.value}</dd>
                  <dt className="ar-mono">{item.label}</dt>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <div className="ar-grid ar-captures">
          <Capture
            className="ar-capture-main"
            src="/media/rugburn-casefile.webp"
            alt="Rugburn public casefile for Punch, with a safety score of 60, a price chart, and top-10 holders at 7.6 percent"
            caption="Public casefile for Punch, rugburn.io/containment. Captured 5 Dec 2026."
            width={1600}
            height={1056}
            sizes="(min-width: 1024px) 64vw, 100vw"
          />
          <div className="ar-capture-stack">
            <Capture
              src="/media/rugburn-deployers.webp"
              alt="Rugburn ranked deployers table"
              caption="Ranked deployers, rugburn.io/deployers."
              sizes="(min-width: 1024px) 32vw, 100vw"
            />
            <Capture
              src="/media/rugburn-mcp.webp"
              alt="Rugburn MCP server documentation page"
              caption="MCP server docs, rugburn.io/docs/mcp."
              sizes="(min-width: 1024px) 32vw, 100vw"
            />
          </div>
        </div>
        <ShowcaseLoops />
        <div className="ar-grid ar-rugburn-detail">
          <div className="ar-concerns">
            <p className="ar-mono ar-muted">Engineering concerns</p>
            <ol>
              {rugburn.concerns.map((item, i) => (
                <li key={item}><span className="ar-mono ar-muted">{String(i + 1).padStart(2, "0")}</span>{item}</li>
              ))}
            </ol>
          </div>
          <div className="ar-facts">
            <p className="ar-mono ar-muted">Built</p>
            <ul>
              {rugburn.facts.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </div>
      </article>

      <FullBleed
        src="/work/rugburn-reconstruct-the-operation.webp"
        alt="Rugburn banner: Reconstruct the Operation, with funding lines converging"
        width={2400}
        height={1212}
        label="Brand / campaign visual"
        caption="Rugburn campaign banner. Brand artwork, not case evidence."
      />

      <article className="ar-system ar-seametry" aria-labelledby="seametry-title">
        <div className="ar-grid">
          <header className="ar-system-head ar-seametry-head">
            <p className="ar-mono ar-muted">{seametry.index} / {seametry.kind}</p>
            <h3 id="seametry-title">{seametry.name}</h3>
            <p className="ar-system-summary">{seametry.summary}</p>
            <p className="ar-links">
              <a href={seametry.url} target="_blank" rel="noreferrer">seametry.xyz <ExternalIcon /></a>
              <a href={seametry.source} target="_blank" rel="noreferrer">Source <ExternalIcon /></a>
              <a href={seametry.evidence} target="_blank" rel="noreferrer">Devnet transcript <ExternalIcon /></a>
              <Link href={seametry.caseStudy}>Case study <NextIcon /></Link>
            </p>
          </header>
          <dl className="ar-status">
            {seametry.status.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd className="ar-mono">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="ar-grid ar-captures">
<figure className="ar-capture ar-capture-main ar-seametry-lead">
            <AutoVideo
              className="ar-capture-media"
              src="/media/seametry-hall.mp4"
              webm="/media/seametry-hall.webm"
              poster="/media/seametry-hall-poster.webp"
              width={1280}
              height={720}
              label="Seametry homepage: Open AP ETFs, with the Hall drawn in 3D"
            />
            <figcaption className="ar-mono">seametry.xyz homepage, dark theme. Screen recording, 12s loop.</figcaption>
          </figure>
          <div className="ar-capture-stack">
            <Capture
              src="/media/seametry-basket.webp"
              alt="Seametry basket page for Defense and Autonomy"
              caption="A published basket in the Seametry app."
              sizes="(min-width: 1024px) 32vw, 100vw"
            />
          </div>
        </div>
        <div className="ar-diagrams">
          {[
            { key: "issuance", data: seametry.diagrams.issuance, Diagram: IssuanceDiagram },
            { key: "controls", data: seametry.diagrams.controls, Diagram: ControlsDiagram },
            { key: "redemption", data: seametry.diagrams.redemption, Diagram: RedemptionDiagram },
          ].map(({ key, data, Diagram }, i) => (
            <figure key={key} className="ar-diagram ar-reveal">
              <div className="ar-diagram-head">
                <span className="ar-mono ar-muted">{`S.${i + 1} · diagram`}</span>
                <span className="ar-mono ar-state">{data.state}</span>
              </div>
              <Diagram />
              <figcaption>
                <strong>{data.title}</strong>
                <span>{data.caption}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </article>
    </section>
  )
}
