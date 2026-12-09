import DitherPortrait from "./DitherPortrait"

export default function Hero() {
  return (
    <section className="hx" aria-labelledby="hx-title">
      <div className="hx-inner">
        <div className="hx-meta hx-mono">
          <span className="hx-meta-id">001 / Victor Nwachukwu</span>
          <span className="hx-meta-hide">Port Harcourt 4.82°N 7.03°E → Remote</span>
          <span className="hx-live"><i aria-hidden="true" />Taking on engagements</span>
        </div>

        <div className="hx-grid">
          <div className="hx-copy">
            <h1 id="hx-title" className="hx-title">
              <span className="hx-px">Financial</span> systems<br className="hx-br" /> and{" "}
              <span className="hx-px hx-title-b">forensic</span> depth.
            </h1>
            <p className="hx-lede">
              I build financial infrastructure end to end and investigate how money moves on-chain, from backend
              services and transaction flows to the interfaces people trust. Founder of{" "}
              <a href="https://rugburn.io" target="_blank" rel="noreferrer">Rugburn</a> and{" "}
              <a href="https://seametry.xyz" target="_blank" rel="noreferrer">Seametry</a>.
            </p>
            <div className="hx-actions">
              <a className="hx-btn hx-btn-primary" href="#contact">
                Start a project
                <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8h10.5M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
              </a>
              <a className="hx-btn hx-btn-ghost" href="#reel">
                <span className="hx-play" aria-hidden="true" />
                Watch the reel
              </a>
            </div>
          </div>

          <figure className="hx-figure">
            <DitherPortrait />
          </figure>
        </div>

      </div>
    </section>
  )
}
