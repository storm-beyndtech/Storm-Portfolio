import Image from "next/image"

type FullBleedProps = { src: string; alt: string; width: number; height: number; caption: string; label: string }

export default function FullBleed({ src, alt, width, height, caption, label }: FullBleedProps) {
  return (
    <figure className="ar-bleed">
      <div className="ar-bleed-media">
        <Image src={src} alt={alt} width={width} height={height} sizes="100vw" loading="lazy" />
        <span className="ar-slide-tag ar-mono">{label}</span>
      </div>
      <figcaption className="ar-mono">{caption}</figcaption>
    </figure>
  )
}
