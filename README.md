# The personal website of Justin Wallace

This is still a work in progress. It IS live and good enough for me to use, but I'm still tuning it, adding features, and managing technical debt.

## Primary Tech Stack

- **React** - Used because of its popularity within the community and my familiarity.
- **Typescript** - Used for static typing and code completion/documentation.
- **NextJS 13+** - Used because I wanted to build something with the new app directory.
- **Tailwind** - Used because of its developer experience, flexibility, and the fact that it's zero runtime.
- **Bun** - Package manager, script runner and test runner in one, and fast at all three.

## Features

- Light/dark toggle
- Statically generated
- Semantic release (automatic versioning and changelog generation)
- CI/CD (Github Actions)
- Linting (eslint, commit linting, prettier)
- Husky (pre-commit & pre-push hooks)
- Testing (unit and e2e)
- Accessibility (axe)
- Local content (committed JSON, no CMS or API at build time)
- Composable content-driven components and pages
- Task for every day-to-day command

## Icons

An icon sprite is currently generated from the `src/assets/icons` directory. This reduces the load time for SVG's.

To add to the icon sprite you add an SVG to the `src/assets/icons` directory and run `task icons` to create a new sprite. This will:

- strip out extra attributes and optimize the SVG
- create a new sprite in `public`
- create a new types file at `src/molecules/icon/iconIds.ts` with the new icon names

## Getting started

You need [Bun](https://bun.sh) (the version in `package.json`'s `packageManager` field) and [Task](https://taskfile.dev).

```
task dev      # install if needed, then serve on http://localhost:3030
task check    # lint, format, types, tests and the dependency audit, as CI runs them
task          # list every task
```

Tests run on Bun's built-in runner with Testing Library and [happy-dom](https://github.com/capricorn86/happy-dom); the setup is in `test/` and `bunfig.toml`.
