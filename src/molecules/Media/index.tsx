import { type FC } from "react"
import Image from "next/image"
import LoopingVideo from "@molecules/Media/LoopingVideo"
import type { Image as ContentImage } from "src/content/schema"

/** Video files are played like a GIF; anything else goes through next/image. */
export const isVideo = (src: string) => /\.(mp4|webm)$/i.test(src.split(/[?#]/)[0])

/**
 * next/image takes a requested size and corrects to the file's own shape once
 * loaded. A video needs its real size up front, or its box jumps on load.
 */
export const mediaSize = (image: ContentImage, width: number, height: number) =>
  isVideo(image.url) ? { width: image.width, height: image.height } : { width, height }

export interface MediaProps {
  src: string
  alt: string
  width: number
  height: number
  /** Still frame for a video. Ignored for images. */
  poster?: string
  className?: string
  /** Images only. */
  priority?: boolean
  /** Images only. */
  loading?: "eager" | "lazy"
  /** Videos only: false pauses it even while on screen. */
  active?: boolean
}

/** An image, or a muted looping video standing in for a GIF. */
const Media: FC<MediaProps> = ({
  src,
  alt,
  width,
  height,
  poster,
  className,
  priority,
  loading,
  active,
}) =>
  isVideo(src) ? (
    <LoopingVideo
      src={src}
      poster={poster}
      label={alt}
      width={width}
      height={height}
      className={className}
      active={active}
    />
  ) : (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={className}
      priority={priority}
      loading={loading}
    />
  )

export default Media
