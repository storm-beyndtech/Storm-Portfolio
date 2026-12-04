type SectionHeadProps = { index: string; title: string; id: string; note?: string }

export default function SectionHead({ index, title, id, note }: SectionHeadProps) {
  return (
    <header className="ar-section-head">
      <span className="ar-mono ar-muted">{index}</span>
      <h2 id={id}>{title}</h2>
      {note ? <p className="ar-section-note">{note}</p> : null}
    </header>
  )
}
