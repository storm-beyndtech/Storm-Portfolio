import AutoVideo from "./AutoVideo"
const loops = [
  {
    key: "smart-money",
    className: "ar-loop-wide",
    clip: "rugburn-smart-money",
    title: "Smart Money map",
    caption: "Top traders by PnL on rugburn.io, drawn as a risk-graded 3D map. Eight seconds of a live-product recording, table cropped out.",
  },
  {
    key: "film",
    className: "ar-loop-film",
    clip: "rugburn-film",
    title: "Homepage film",
    caption: "A van cut to a face-tracking close-up, from the rugburn.io homepage film. Brand film, not case evidence.",
  },
] as const

export default function ShowcaseLoops() {
  return (
    <div className="ar-loops">
      {loops.map((loop) => {
        return (
          <figure key={loop.key} className={`ar-loop ${loop.className} ar-reveal`}>
            <AutoVideo
              className="ar-loop-frame"
              clip={loop.clip}
              label={loop.title}
            />
            <figcaption>
              <span className="ar-loop-text">
                <strong>{loop.title}</strong>
                <span>{loop.caption}</span>
              </span>
            </figcaption>
          </figure>
        )
      })}
    </div>
  )
}
