import AutoVideo from "./AutoVideo"
import type { ClipId } from "@/content/media"

type Props = {
  clip: ClipId
  eyebrow: string
  title: string
  copy: string
  label: string
  caption: string
}

export default function FeatureClip({ clip, eyebrow, title, copy, label, caption }: Props) {
  return (
    <section className="ar-section ar-feature" aria-labelledby="feature-title">
      <div className="ar-grid ar-feature-head">
        <p className="ar-eyebrow ar-feature-eyebrow">{eyebrow}</p>
        <h2 id="feature-title" className="ar-feature-title">{title}</h2>
        <p className="ar-feature-copy">{copy}</p>
      </div>
      <figure className="ar-feature-media">
        <AutoVideo className="ar-feature-video" clip={clip} label={label} toggle={false} />
        <figcaption className="ar-mono">{caption}</figcaption>
      </figure>
    </section>
  )
}
