import SectionHead from "@/components/archive/SectionHead"
import EvidenceChain from "./EvidenceChain"
import TypeAxis from "./TypeAxis"

export default function Lab() {
  return (
    <section className="ar-section lb" id="lab" aria-labelledby="lab-title">
      <SectionHead
        title="Lab"
        id="lab-title"
        note="Two working pieces, not pictures of them: the evidence model behind Rugburn, and the type system this site runs on."
      />
      <div className="lb-grid">
        <article className="lb-card lb-card-chain" aria-labelledby="lb-chain-title">
          <header className="lb-card-head">
            <p className="lb-mono lb-dim">L.01 · Evidence model</p>
            <h3 id="lb-chain-title">Change one record. <em>Watch the rest refuse.</em></h3>
            <p>
              Rugburn never overwrites evidence. Each entry carries the hash of the one before it, so an edit anywhere
              breaks every entry after. Edit a payload, or tamper with one, and the chain says so.
            </p>
          </header>
          <EvidenceChain />
          <p className="lb-mono lb-dim lb-note">Illustrative entries. Real casefiles are redacted by design.</p>
        </article>
        <article className="lb-card" aria-labelledby="lb-type-title">
          <header className="lb-card-head">
            <p className="lb-mono lb-dim">L.02 · Type system</p>
            <h3 id="lb-type-title">One family, <em>three voices.</em></h3>
            <p>Pixel for what you should remember, sans for what you read, mono for where a number came from.</p>
          </header>
          <TypeAxis />
        </article>
      </div>
    </section>
  )
}
