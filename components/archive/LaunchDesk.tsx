import { launchDesk, launchDeskArticleUrl } from "@/content/investigation"
import { ExternalIcon } from "./Icons"
import FullBleed from "./FullBleed"

export default function LaunchDesk() {
  return (
    <section className="ar-section ar-launchdesk" aria-labelledby="launchdesk-title">
      <div className="ar-grid">
        <header className="ar-launchdesk-head">
          <p className="ar-eyebrow">Featured · {launchDesk.label}</p>
          <h2 id="launchdesk-title">{launchDesk.title}</h2>
          <p className="ar-system-summary">{launchDesk.summary}</p>
          <p className="ar-links">
            <a href={launchDeskArticleUrl} target="_blank" rel="noreferrer">Read the article on X <ExternalIcon /></a>
          </p>
        </header>
        <dl className="ar-ld-figures">
          {launchDesk.figures.map((item) => (
            <div key={item.label} className={`ar-reveal${item.value.startsWith("-") ? " is-risk" : ""}`}>
              <dt className="ar-mono">{item.label}</dt>
              <dd className="ar-figure">{item.value.replace(/^-/, "−")}</dd>
            </div>
          ))}
        </dl>
      </div>
      <FullBleed
        src="/media/launchdesk-cover.webp"
        alt="Cover figure of the launch desk article: funding roots converging on one collection wallet"
        width={2400}
        height={960}
        label="Published research"
        caption="Cover figure of the launch desk X Article, 4 Dec 2026. Observed on-chain activity only."
      />
    </section>
  )
}
