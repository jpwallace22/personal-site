import { act, render, screen } from "@testing-library/react"
import { axe, toHaveNoViolations } from "jest-axe"
import Media, { isVideo, mediaSize } from "@molecules/Media"

expect.extend(toHaveNoViolations)

const LABEL = "The extension at work"
const video = {
  src: "/videos/demo.mp4",
  poster: "/videos/demo.jpg",
  width: 800,
  height: 450,
  alt: LABEL,
}
/** <video> has no ARIA role, so labelled ones are found by their label. */
const getVideo = () => screen.getByLabelText<HTMLVideoElement>(LABEL)

describe("isVideo", () => {
  it("matches video files only", () => {
    expect(isVideo("/videos/demo.mp4")).toBe(true)
    expect(isVideo("/videos/demo.WEBM?v=2")).toBe(true)
    expect(isVideo("/images/demo.gif")).toBe(false)
    expect(isVideo("/images/mp4-logo.png")).toBe(false)
  })
})

describe("mediaSize", () => {
  const image = { url: "/images/a.png", alt: "", width: 1200, height: 800 }

  it("keeps the requested size for images", () => {
    expect(mediaSize(image, 700, 700)).toEqual({ width: 700, height: 700 })
  })

  it("uses the real size for videos", () => {
    expect(mediaSize({ ...image, url: "/videos/a.mp4" }, 700, 700)).toEqual({
      width: 1200,
      height: 800,
    })
  })
})

describe("Media", () => {
  it("renders an image for image files", () => {
    render(<Media src="/images/a.png" alt="A" width={10} height={10} />)
    expect(screen.getByRole("img", { name: "A" })).toBeInTheDocument()
  })

  it("renders a video that behaves like a GIF", () => {
    render(<Media {...video} />)
    const el = getVideo()
    expect(el.tagName).toBe("VIDEO")
    expect(el).toHaveAttribute("src", video.src)
    expect(el).toHaveAttribute("poster", video.poster)
    expect(el).toHaveAttribute("loop")
    expect(el).toHaveAttribute("playsinline")
    expect(el).toHaveAttribute("preload", "none")
    expect(el).not.toHaveAttribute("controls")
    expect(el.muted).toBe(true)
  })

  it("labels described videos", async () => {
    const { container } = render(<Media {...video} />)
    expect(getVideo()).not.toHaveAttribute("aria-hidden")
    expect(await axe(container)).toHaveNoViolations()
  })

  it("hides decorative videos from assistive tech", () => {
    const { container } = render(<Media {...video} alt="" />)
    // A decorative video has no label or role to query by.
    // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
    expect(container.querySelector("video")).toHaveAttribute("aria-hidden", "true")
  })

  describe("playback", () => {
    let trigger: (isIntersecting: boolean) => void
    const play = jest.fn(() => Promise.resolve())
    const pause = jest.fn()
    // Bun runs every test file in one process, so put back what we replace.
    const realObserver = window.IntersectionObserver
    const { play: realPlay, pause: realPause } = window.HTMLMediaElement.prototype

    beforeEach(() => {
      play.mockClear()
      pause.mockClear()
      window.HTMLMediaElement.prototype.play = play
      window.HTMLMediaElement.prototype.pause = pause
      window.IntersectionObserver = jest.fn((callback) => {
        trigger = (isIntersecting) =>
          callback([{ isIntersecting } as IntersectionObserverEntry], {} as IntersectionObserver)
        return { observe: jest.fn(), disconnect: jest.fn() }
      }) as unknown as typeof IntersectionObserver
    })

    afterEach(() => {
      window.IntersectionObserver = realObserver
      window.HTMLMediaElement.prototype.play = realPlay
      window.HTMLMediaElement.prototype.pause = realPause
    })

    it("autoplays even when reduced motion is requested, like a GIF", () => {
      window.matchMedia = jest.fn(() => ({ matches: true })) as unknown as typeof window.matchMedia
      render(<Media {...video} />)
      act(() => trigger(true))
      expect(play).toHaveBeenCalledTimes(1)
      expect(getVideo()).not.toHaveAttribute("controls")
      // @ts-expect-error -- jsdom has none; restore that.
      delete window.matchMedia
    })

    it("plays on screen and pauses off screen", () => {
      render(<Media {...video} />)
      expect(play).not.toHaveBeenCalled()

      act(() => trigger(true))
      expect(play).toHaveBeenCalledTimes(1)

      act(() => trigger(false))
      expect(pause).toHaveBeenCalled()
    })

    it("stays paused when inactive", () => {
      render(<Media {...video} active={false} />)
      act(() => trigger(true))
      expect(play).not.toHaveBeenCalled()
    })
  })
})
