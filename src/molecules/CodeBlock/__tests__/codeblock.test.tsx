import { act, render } from "@testing-library/react"
import { axe, toHaveNoViolations } from "jest-axe"
import CodeBlock from "../"

describe("CodeBlock component", () => {
  expect.extend(toHaveNoViolations)

  const node = {
    type: "code" as const,
    language: "javascript",
    code: 'const message = "Hello, World!";',
  }

  test("renders the code block", () => {
    const { getByText } = render(<CodeBlock code={node.code} language={node.language} />)
    const codeElement = getByText(node.code)
    expect(codeElement).toBeInTheDocument()
  })

  test("renders the correct language label", () => {
    const { getByText } = render(<CodeBlock code={node.code} language={node.language} />)
    const languageLabel = getByText(node.language)
    expect(languageLabel).toBeInTheDocument()
  })

  test("copies code on button on click", () => {
    const writeText = jest.spyOn(navigator.clipboard, "writeText").mockResolvedValue(undefined)
    const { getByRole } = render(<CodeBlock code={node.code} language={node.language} />)
    const copyButton = getByRole("button", { name: "Copy" })
    copyButton.click()
    expect(writeText).toHaveBeenCalledWith(node.code)
    writeText.mockRestore()
  })

  test("does not block copying text elsewhere on the page", () => {
    render(<CodeBlock code={node.code} language={node.language} />)
    const event = new Event("copy", { bubbles: true, cancelable: true })
    act(() => {
      document.body.dispatchEvent(event)
    })
    expect(event.defaultPrevented).toBe(false)
  })

  it("renders without accessibility violations", async () => {
    const { container } = render(<CodeBlock code={node.code} language={node.language} />)
    expect(await axe(container)).toHaveNoViolations()
  })
})
