import juno from "src/content/projects/juno"
import octoai from "src/content/projects/octoai"
import octoml from "src/content/projects/octoml"
import reactLazify from "src/content/projects/react-lazify"
import solana from "src/content/projects/solana"
import spotifyWidget from "src/content/projects/spotify-widget"
import thisSite from "src/content/projects/this-site"
import webstacksUiLibrary from "src/content/projects/webstacks-ui-library"

/**
 * Drafts (projects and blog posts) show under `next dev` and are left out in
 * production: no card, no link, and no page (its URL is a 404).
 *
 * HIDE_DRAFTS=true drops them under `next dev` too, to preview the site as it
 * will ship (`task dev:prod`). The dev panel (Cmd+K) overrides this for one
 * browser; see src/drafts/showDrafts.
 */
export const draftsByDefault = (
  env = process.env.NODE_ENV,
  hideDrafts = process.env.HIDE_DRAFTS === "true"
) => env !== "production" && !hideDrafts

export const isVisible = (record: { draft?: boolean }, drafts = draftsByDefault()) =>
  !record.draft || drafts

/**
 * The order shown on the home page, which also drives the "Next Project" card
 * at the foot of a project page. octoml is deliberately not featured.
 */
const featured = [juno, octoai, webstacksUiLibrary, spotifyWidget, solana, thisSite, reactLazify]

export const getFeatured = (drafts?: boolean) =>
  featured.filter((project) => isVisible(project, drafts))

/** Everything with a page, featured or not. */
export const getAll = (drafts?: boolean) =>
  [...featured, octoml].filter((project) => isVisible(project, drafts))
