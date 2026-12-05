import Image from "next/image"

type CaptureProps = { src: string; alt: string; caption: string; width?: number; height?: number; sizes?: string; className?: string }

export default function Capture({ src, alt, caption, width = 1600, height = 1000, sizes = "(min-width: 1024px) 50vw, 100vw", className = "" }: CaptureProps) {
  return (
    <figure className={`ar-capture ${className}`}>
      <div className="ar-capture-media">
        <Image src={src} alt={alt} width={width} height={height} sizes={sizes} loading="lazy" />
      </div>
      <figcaption className="ar-mono">{caption}</figcaption>
    </figure>
  )
}
