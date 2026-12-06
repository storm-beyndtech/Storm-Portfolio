type SectionHeadProps = { title: string; id: string; note?: string }

export default function SectionHead({ title, id, note }: SectionHeadProps) {
  return (
    <header className="ar-section-head">
      <div className="ar-section-label">
        <h2 id={id}>{title}</h2>
      </div>
      {note ? <p className="ar-section-note">{note}</p> : null}
    </header>
  )
}
