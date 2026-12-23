import { cookies, draftMode } from "next/headers"
import { draftsByDefault } from "src/content/projects"
import { DRAFTS_COOKIE } from "src/drafts/constants"

/**
 * Whether this request should see drafts.
 *
 * In production that is Next's Draft Mode: pages stay static for everyone, and
 * only a browser that turned it on in the dev panel gets them rendered with
 * drafts. In development every request is rendered anyway, so the cookie is read
 * directly and can also turn drafts off.
 */
export const showDrafts = async (): Promise<boolean> => {
  if (process.env.NODE_ENV === "production") {
    return (await draftMode()).isEnabled
  }
  const choice = (await cookies()).get(DRAFTS_COOKIE)?.value
  return choice ? choice === "on" : draftsByDefault()
}
