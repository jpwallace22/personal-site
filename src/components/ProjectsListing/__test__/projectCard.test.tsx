import { render } from "@testing-library/react"
import { axe, toHaveNoViolations } from "jest-axe"
import { fakeImage, fakeTechs } from "@utils/mockDataForTest"
import ProjectCard from "../ProjectCard"

describe("ProjectCard", () => {
  // Bun runs every test file in one process, so put back what we replace.
  const realObserver = window.IntersectionObserver
  afterEach(() => {
    window.IntersectionObserver = realObserver
  })

  beforeEach(() => {
    const mockIntersectionObserver = jest.fn()
    mockIntersectionObserver.mockReturnValue({
      observe: () => null,
      unobserve: () => null,
      disconnect: () => null,
    })
    window.IntersectionObserver = mockIntersectionObserver as unknown as typeof IntersectionObserver
  })

  expect.extend(toHaveNoViolations)

  it("renders the component with correct props", async () => {
    const title = "Project Title"
    const reverse = true
    const subtitle = "Project Subtitle"
    const slug = "project-slug"

    const { container, getByRole } = render(
      <ProjectCard
        title={title}
        bannerImage={fakeImage}
        reverse={reverse}
        subtitle={subtitle}
        techStack={fakeTechs}
        excerpt=""
        slug={slug}
      />
    )

    const articleElement = getByRole("article")
    const linkElement = getByRole("link")
    const imageElement = getByRole("img", { name: "Fake Image" })

    expect(articleElement).toBeInTheDocument()
    expect(linkElement).toBeInTheDocument()
    expect(imageElement).toBeInTheDocument()

    expect(await axe(container)).toHaveNoViolations()
  })
})
