import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, mock, spyOn } from "bun:test"
import DevPanel from "@components/DevPanel"

const setDrafts = mock(async (_on: boolean) => {})
mock.module("src/drafts/setDrafts", () => ({ setDrafts }))

const reload = spyOn(window.location, "reload").mockImplementation(() => {})

const clearCookie = () => {
  document.cookie = "show-drafts=; max-age=0; path=/"
}

describe("DevPanel", () => {
  beforeEach(() => {
    clearCookie()
    setDrafts.mockClear()
    reload.mockClear()
  })
  afterEach(clearCookie)

  const panel = () => screen.getByRole<HTMLDialogElement>("dialog", { hidden: true })

  it.each([{ metaKey: true }, { ctrlKey: true }])("opens and closes with %p + k", (modifier) => {
    render(<DevPanel drafts={false} />)
    expect(panel().open).toBe(false)
    fireEvent.keyDown(document, { key: "k", ...modifier })
    expect(panel().open).toBe(true)
    fireEvent.keyDown(document, { key: "k", ...modifier })
    expect(panel().open).toBe(false)
  })

  it("ignores a plain k", () => {
    render(<DevPanel drafts={false} />)
    fireEvent.keyDown(document, { key: "k" })
    expect(panel().open).toBe(false)
  })

  it("turns drafts on and reloads the page", async () => {
    render(<DevPanel drafts={false} />)
    fireEvent.keyDown(document, { key: "k", metaKey: true })
    fireEvent.click(screen.getByRole("switch", { name: "Show drafts" }))
    await waitFor(() => expect(reload).toHaveBeenCalledTimes(1))
    expect(setDrafts).toHaveBeenCalledWith(true)
  })

  it("turns drafts back on when the cookie outlives Draft Mode", async () => {
    document.cookie = "show-drafts=on; path=/"
    render(<DevPanel drafts={false} />)
    await waitFor(() => expect(reload).toHaveBeenCalledTimes(1))
    expect(setDrafts).toHaveBeenCalledWith(true)
  })

  it("only tries that once, so it can't reload forever", async () => {
    document.cookie = "show-drafts=on; path=/"
    const { unmount } = render(<DevPanel drafts={false} />)
    await waitFor(() => expect(reload).toHaveBeenCalledTimes(1))
    unmount()
    render(<DevPanel drafts={false} />)
    expect(setDrafts).toHaveBeenCalledTimes(1)
  })

  it("does nothing on load for a regular visitor", () => {
    render(<DevPanel drafts={false} />)
    expect(setDrafts).not.toHaveBeenCalled()
  })
})
