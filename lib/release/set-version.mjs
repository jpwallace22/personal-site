/**
 * Local semantic-release plugin: writes the release version into package.json.
 *
 * Stands in for @semantic-release/npm, which, with publishing off, only did
 * this, but installed a full copy of the npm CLI (and its tar) to do it.
 * @semantic-release/git then commits package.json as before.
 *
 * Only the "version" value is replaced, so the rest of the file is untouched.
 */
import { readFile, writeFile } from "node:fs/promises"
import path from "node:path"

const VERSION = /^(\s*"version"\s*:\s*")[^"]*(")/m

export const verifyConditions = async (_config, { cwd }) => {
  const raw = await readFile(path.join(cwd, "package.json"), "utf8")
  if (!VERSION.test(raw)) throw new Error('package.json has no top-level "version" field to update')
}

export const prepare = async (_config, { cwd, nextRelease, logger }) => {
  const file = path.join(cwd, "package.json")
  const raw = await readFile(file, "utf8")
  const updated = raw.replace(VERSION, `$1${nextRelease.version}$2`)
  if (JSON.parse(updated).version !== nextRelease.version) {
    throw new Error(`Failed to write version ${nextRelease.version} to package.json`)
  }
  await writeFile(file, updated)
  logger.log("Wrote version %s to package.json", nextRelease.version)
}
