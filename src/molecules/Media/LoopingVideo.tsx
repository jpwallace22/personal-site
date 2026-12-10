"use client"

import { type FC, useEffect, useRef, useState } from "react"

export interface LoopingVideoProps {
  src: string
  /** Still frame shown before the video loads, and if it never plays. */
  poster?: string
  /** Describes the video. Empty means decorative, like an image with alt="". */
  label?: string
  width: number
  height: number
  className?: string
  /** Set false to pause it even while on screen (e.g. a hidden, stacked slide). */
  active?: boolean
}

/**
 * A video that behaves like a GIF: muted, looping, inline, no controls.
 *
 * It downloads nothing until it is on screen, plays only while visible, and
 * pauses when scrolled away. Like a GIF, it always autoplays.
 */
const LoopingVideo: FC<LoopingVideoProps> = ({
  src,
  poster,
  label,
  width,
  height,
  className,
  active = true,
}) => {
  const ref = useRef<HTMLVideoElement>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const video = ref.current
    if (!video || typeof IntersectionObserver === "undefined") return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.25,
    })
    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const video = ref.current
    if (!video) return
    if (inView && active) {
      // Browsers only autoplay muted video; set it as a property to be sure.
      video.muted = true
      // play() rejects if interrupted by a pause or blocked by the browser
      // (e.g. iOS Low Power Mode); the poster simply stays up.
      video.play().catch(() => {})
    } else {
      video.pause()
    }
  }, [inView, active])

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      width={width}
      height={height}
      className={className}
      muted
      loop
      playsInline
      preload="none"
      aria-label={label || undefined}
      aria-hidden={!label || undefined}
    />
  )
}

export default LoopingVideo
