/// <reference types="bun-types/test-globals" />
// The line above types the globals bun test provides (describe, it, expect,
// jest...), so test files need no imports, as under Jest.

import type { TestingLibraryMatchers } from "@testing-library/jest-dom/matchers"

declare module "bun:test" {
  interface Matchers<T>
    extends TestingLibraryMatchers<ReturnType<typeof expect.stringContaining>, T> {
    /** From jest-axe, registered per suite with expect.extend(toHaveNoViolations). */
    toHaveNoViolations(): T
  }
}
