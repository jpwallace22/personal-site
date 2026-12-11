/**
 * Gives `bun test` a browser-like DOM (happy-dom). Preloaded before
 * test/setup.ts, because Testing Library reads `document` when it loads.
 */
import { GlobalRegistrator } from "@happy-dom/global-registrator"

// A real origin, as jsdom had: next/image resolves relative srcs against it.
GlobalRegistrator.register({ url: "http://localhost:3030" })
