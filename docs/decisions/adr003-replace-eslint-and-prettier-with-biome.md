---
status: accepted
date: 2026-12-06
decision-makers: Raul Rosa
---
# Replace ESLint and Prettier with Biome

## Context and Problem Statement

Linting and formatting used ESLint 8 with Prettier, joined by `eslint-config-prettier`,
`eslint-plugin-prettier` and `eslint-config-next`. That is two tools, several plugins and their
configuration files, and linting was slow in larger projects I work on. Which tooling should the
project use for linting and formatting?

## Decision Drivers

* Fast feedback when linting and formatting, locally and in CI.
* A single tool and a single configuration file.
* No plugin glue to keep compatible between the linter and the formatter.
* The same tooling as in my professional projects, where I made the same change for the same
  reason.

## Considered Options

* ESLint with Prettier (the previous setup)
* Biome

## Decision Outcome

Chosen option: "Biome", because it lints and formats with one tool configured in `biome.json`, and
it is much faster than running ESLint and Prettier. The speed problem was real in my other
projects, and it was one of the main reasons for the change there too.

### Consequences

* Good, because `bun run lint` and `bun run format` are quick, and the setup has one dependency
  and one config file.
* Good, because the linter and formatter can no longer disagree with each other.
* Bad, because Biome has fewer rules and no plugin ecosystem comparable to ESLint's. A rule that
  only exists as an ESLint plugin would not be available.
* Bad, because Biome also formats Markdown. Markdown formatting and linting are disabled in
  `biome.json` so that it does not rewrite the documentation.

## More Information

* [Biome](https://biomejs.dev/)
