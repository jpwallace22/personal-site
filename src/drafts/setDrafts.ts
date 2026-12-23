"use server"

import { cookies, draftMode } from "next/headers"
import { DRAFTS_COOKIE } from "src/drafts/constants"

const ONE_YEAR = 60 * 60 * 24 * 365

/** Turns drafts on or off for this browser only. */
export const setDrafts = async (on: boolean): Promise<void> => {
  const draft = await draftMode()
  if (on === true) {
    draft.enable()
  } else {
    draft.disable()
  }

  // Draft Mode's own cookie ends with the browser session and with every deploy.
  // This one lasts, and the dev panel uses it to turn Draft Mode back on. It is
  // readable by the page for that reason, and only holds "on" or "off".
  ;(await cookies()).set(DRAFTS_COOKIE, on === true ? "on" : "off", {
    maxAge: ONE_YEAR,
    path: "/",
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  })
}
