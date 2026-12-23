import { getAllProjectCards, getBlogPost, getBlogPosts, getProject } from "src/content"
import { draftsByDefault, isVisible } from "src/content/projects"

describe("draftsByDefault", () => {
  it("shows drafts outside production", () => {
    expect(draftsByDefault("development", false)).toBe(true)
    expect(draftsByDefault("test", false)).toBe(true)
  })

  it("hides them in production, and when HIDE_DRAFTS is set", () => {
    expect(draftsByDefault("production", false)).toBe(false)
    expect(draftsByDefault("development", true)).toBe(false)
  })
})

describe("isVisible", () => {
  it("only shows a draft when drafts are on", () => {
    expect(isVisible({ draft: true }, true)).toBe(true)
    expect(isVisible({ draft: true }, false)).toBe(false)
  })

  it("always shows published records", () => {
    expect(isVisible({ draft: false }, false)).toBe(true)
    expect(isVisible({}, false)).toBe(true)
  })
})

describe("content accessors", () => {
  it("leave drafts out of lists and pages when drafts are off", () => {
    expect(getBlogPosts(false).some((post) => "draft" in post && post.draft)).toBe(false)
    expect(getBlogPost("test", false)).toBeUndefined()
    expect(getBlogPost("test", true)?.slug).toBe("test")
    for (const { slug } of getAllProjectCards(false)) {
      expect(getProject(slug, true)?.draft).not.toBe(true)
    }
  })
})
