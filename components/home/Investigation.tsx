import ArrowIcon from "@/components/site/ArrowIcon"
import { launchDesk, launchDeskArticleUrl } from "@/content/investigation"

export default function Investigation() {
  return (
    <section className="section-shell investigation" id="investigation" aria-labelledby="investigation-title">
      <div className="investigation-head">
        <p className="eyebrow">{launchDesk.label}</p>
        <h2 id="investigation-title">{launchDesk.title}</h2>
        <p>{launchDesk.summary}</p>
        {launchDeskArticleUrl ? (
          <a className="primary-button" href={launchDeskArticleUrl} target="_blank" rel="noreferrer">
            Read the article <ArrowIcon />
          </a>
        ) : (
          <p className="investigation-link-pending">[ARTICLE LINK]</p>
        )}
      </div>
      <dl className="investigation-figures">
        {launchDesk.figures.map((item) => (
          <div key={item.label}>
            <dt>{item.label}</dt>
            <dd>{item.value}</dd>
          </div>
        ))}
      </dl>
      <p className="investigation-note">{launchDesk.note}</p>
    </section>
  )
}
