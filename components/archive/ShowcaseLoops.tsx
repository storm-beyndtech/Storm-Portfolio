import AutoVideo from "./AutoVideo"

const loops = [
  {
    key: "smart-money",
    className: "ar-loop-wide",
    src: "/work/rugburn-smart-money.mp4",
    webm: "/work/rugburn-smart-money.webm",
    poster: "/work/rugburn-smart-money-poster.webp",
    width: 1156,
    height: 424,
    title: "Smart Money map",
    caption: "Top traders by PnL on rugburn.io, drawn as a risk-graded 3D map. Eight seconds of a live-product recording, table cropped out.",
  },
  {
    key: "film",
    className: "ar-loop-film",
    src: "/work/rugburn-film-loop.mp4",
    webm: "/work/rugburn-film-loop.webm",
    poster: "/work/rugburn-film-loop-poster.webp",
    width: 1280,
    height: 720,
    title: "Homepage film",
    caption: "A van cut to a face-tracking close-up, from the rugburn.io homepage film. Brand film, not case evidence.",
  },
]

export default function ShowcaseLoops() {
  return (
    <div className="ar-loops">
      {loops.map((loop) => (
        <figure key={loop.key} className={`ar-loop ${loop.className} ar-reveal`}>
          <AutoVideo className="ar-loop-frame" src={loop.src} webm={loop.webm} poster={loop.poster} width={loop.width} height={loop.height} label={loop.title} />
          <figcaption>
            <span className="ar-loop-text">
              <strong>{loop.title}</strong>
              <span>{loop.caption}</span>
            </span>
          </figcaption>
        </figure>
      ))}
    </div>
  )
}
