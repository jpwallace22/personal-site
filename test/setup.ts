/**
 * Shared setup for `bun test`, preloaded through bunfig.toml.
 */
import { afterEach, expect, mock } from "bun:test"
import * as matchers from "@testing-library/jest-dom/matchers"
import { cleanup } from "@testing-library/react"

// toBeInTheDocument(), toHaveAttribute() and the rest.
expect.extend(matchers)

// Testing Library only cleans up on its own when a test framework's globals
// exist at import time, so unmount between tests explicitly. Every test file
// shares one DOM (Jest gave each its own), so storage is reset too.
afterEach(() => {
  cleanup()
  localStorage.clear()
  sessionStorage.clear()
})

// next-mdx-remote/rsc is an async server component, which cannot render in a
// client-side test. Render the raw source instead, so assertions about copy
// still hold.
mock.module("next-mdx-remote/rsc", () => import("@components/Markdown/__mocks__/nextMdxRemote"))
