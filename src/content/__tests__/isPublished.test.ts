import { isPublished } from "src/content/projects"
import juno from "src/content/projects/juno"
import type { Project } from "src/content/schema"

const project = (draft?: boolean) => ({ ...juno, draft }) as Project

describe("isPublished", () => {
  it("keeps every project outside production", () => {
    expect(isPublished(project(true), "development")).toBe(true)
    expect(isPublished(project(true), "test")).toBe(true)
  })

  it("drops drafts from production builds", () => {
    expect(isPublished(project(true), "production")).toBe(false)
  })

  it("keeps published projects in production", () => {
    expect(isPublished(project(false), "production")).toBe(true)
    expect(isPublished(project(), "production")).toBe(true)
  })

  it("drops drafts outside production when HIDE_DRAFTS is set", () => {
    expect(isPublished(project(true), "development", true)).toBe(false)
    expect(isPublished(project(false), "development", true)).toBe(true)
  })
})
