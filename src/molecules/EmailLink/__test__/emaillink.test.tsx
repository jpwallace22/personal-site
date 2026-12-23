import { fireEvent, render } from "@testing-library/react"
import { axe, toHaveNoViolations } from "jest-axe"
import EmailLink from "@molecules/EmailLink"

expect.extend(toHaveNoViolations)

describe("EmailLink", () => {
  it("keeps the address out of the markup until someone interacts", () => {
    const { container } = render(<EmailLink>Say hi</EmailLink>)
    expect(container.innerHTML).not.toMatch(/mailto|@/)
  })

  it.each([
    ["hover", fireEvent.pointerEnter],
    ["focus", fireEvent.focus],
    ["touch", fireEvent.touchStart],
  ])("becomes a working email link on %s", (_name, interact) => {
    const { getByRole } = render(<EmailLink>Say hi</EmailLink>)
    interact(getByRole("link"))
    expect(getByRole("link").getAttribute("href")).toMatch(/^mailto:[\w.]+@[\w.]+\.com$/)
  })

  it("has no accessibility violations", async () => {
    const { container } = render(<EmailLink>Say hi</EmailLink>)
    expect(await axe(container)).toHaveNoViolations()
  })
})
