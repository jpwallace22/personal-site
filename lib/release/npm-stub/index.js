/**
 * Empty stand-in for @semantic-release/npm, wired in through "resolutions" in
 * package.json.
 *
 * semantic-release depends on @semantic-release/npm for its default plugin
 * list, but this repo sets its own "plugins", so the real one is never loaded.
 * Installing it anyway pulled in the whole npm CLI and its vulnerable tar. Its
 * one job here (writing the version) is done by lib/release/set-version.mjs.
 *
 * If "release.plugins" is ever removed from package.json, the defaults would
 * load this stub, which does nothing: nothing publishes to npm anyway.
 */
module.exports = {}
