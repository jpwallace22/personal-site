import juno from "src/content/projects/juno"
import octoai from "src/content/projects/octoai"
import octoml from "src/content/projects/octoml"
import reactLazify from "src/content/projects/react-lazify"
import solana from "src/content/projects/solana"
import spotifyWidget from "src/content/projects/spotify-widget"
import thisSite from "src/content/projects/this-site"
import webstacksUiLibrary from "src/content/projects/webstacks-ui-library"
import type { Project } from "src/content/schema"

/**
 * Drafts show under `next dev` and are dropped from production builds: no
 * card, no "Next Project" link, and no page (its URL is a 404).
 */
export const isPublished = (project: Project, env = process.env.NODE_ENV) =>
  !project.draft || env !== "production"

/**
 * The order shown on the home page, which also drives the "Next Project" card
 * at the foot of a project page. octoml is deliberately not featured.
 */
export const featuredProjects = [
  juno,
  octoai,
  webstacksUiLibrary,
  spotifyWidget,
  solana,
  thisSite,
  reactLazify,
].filter((project) => isPublished(project))

/** Everything with a page, featured or not. */
export const allProjects = [...featuredProjects, octoml].filter((project) => isPublished(project))
