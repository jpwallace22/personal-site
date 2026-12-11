/**
 * The slice of jest-axe the tests use. Its community types (@types/jest-axe)
 * pull in @types/jest, whose globals would shadow bun:test's.
 */
declare module "jest-axe" {
  import type { AxeResults, RunOptions } from "axe-core"

  export const axe: (html: Element | string, options?: RunOptions) => Promise<AxeResults>
  export const toHaveNoViolations: {
    toHaveNoViolations: (results: unknown) => { pass: boolean; message: () => string }
  }
}
