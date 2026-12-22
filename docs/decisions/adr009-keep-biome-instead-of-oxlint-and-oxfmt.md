---
status: accepted
date: 2026-12-22
decision-makers: Raul Rosa
---
# Keep Biome instead of Oxlint and Oxfmt

## Context and Problem Statement

[ADR-003](adr003-replace-eslint-and-prettier-with-biome.md) chose Biome for linting and formatting.
The [Oxc](https://oxc.rs/) project offers Oxlint and Oxfmt for the same jobs, and Vite 8, which this
project uses, is already built on Oxc. Should the project move to them now?

## Decision Drivers

* Fast feedback when linting and formatting, locally and in CI.
* Keep the main checks, including `import type` in its own statement.
* A single tool and a single configuration file.

## Considered Options

* Keep Biome
* Oxlint and Oxfmt, with the `import` plugin
* Oxlint and Oxfmt, without the `import` plugin

## Decision Outcome

Chosen option: "Keep Biome", because moving does not pay off for a project of this size. Oxc takes
longer to lint and format it, lints fewer file types and needs more to maintain.

The migration was tried before deciding: both Oxc variants were configured so that the existing
source passed without changes, and then measured.

### Consequences

* Good, because `bun run lint` stays as fast as it is, with one dependency and one config file.
* Good, because CSS and JSON files stay linted.
* Bad, because the project does not use the Oxc toolchain that Vite is built on.
* Bad, because the installed size stays larger, about 74 MB instead of 32 MB on macOS.

### When to revisit

* Oxlint lints CSS and JSON, or those checks stop being wanted here.
* A single command lints and formats, without starting Node.js twice.
* The project grows to many thousands of files and the separate `import type` check is no longer
  needed, or the `import` plugin gets faster.

## Pros and Cons of the Options

Median wall time in milliseconds on an Apple M1 Pro, with Biome 2.6.11, Oxlint 1.99.0 and
Oxfmt 0.84.0. The larger size is `src` copied 300 times (12,600 files), to see how the tools scale.
The machine was in use during the runs, so small differences are noise.

| What runs                                    | This repository | 300 copies of `src` |
| -------------------------------------------- | --------------: | ------------------: |
| Lint: Biome                                  |              66 |               3,056 |
| Lint: Oxlint with the `import` plugin        |             254 |               2,354 |
| Lint: Oxlint without it                      |              58 |               1,532 |
| Format check: Biome                          |              66 |               2,045 |
| Format check: Oxfmt                          |              59 |               1,094 |
| Both: `biome check`                          |              67 |               3,294 |
| Both: `oxlint && oxfmt --check`, with plugin |             329 |               3,679 |
| Both: `oxlint && oxfmt --check`, without it  |             115 |               2,603 |

On this repository each Oxc tool on its own is about as fast as Biome, as long as Oxlint does not
load the `import` plugin. Running both is slower because each one starts Node.js, while
`biome check` does the two jobs in one run. Each Oxc tool alone pulls ahead as the file count
grows, but together they beat `biome check` at the larger size only without the `import` plugin.

The [Oxlint benchmarks](https://github.com/oxc-project/bench-javascript-linter) report it as about
2 times faster than Biome. That comparison runs a single rule on the VS Code source code, which is
far larger than this project.

### Keep Biome

* Good, because it is the fastest option here when linting and formatting together.
* Good, because one tool and one file also cover CSS and JSON linting.

### Oxlint and Oxfmt, with the `import` plugin

* Good, because `import/consistent-type-specifier-style` rejects inline `type` specifiers, as
  Biome does today.
* Bad, because loading the plugin makes it the slowest option here.
* Bad, because of the drawbacks listed below.

### Oxlint and Oxfmt, without the `import` plugin

* Good, because Oxlint alone is slightly faster than `biome lint`.
* Bad, because `import { type Job, jobs }` is accepted.
* Bad, because of the drawbacks listed below.

Drawbacks of both Oxc options:

* With Oxc, CSS and JSON files would be formatted but no longer linted: generic font family, duplicate
  property, unknown property and duplicate key problems would go unreported.
* Two dependencies and two configuration files.
* `react/rules-of-hooks` has to be off in `src/app/routes`, where it reports the hooks used in the
  `component` option of TanStack Router.
* Oxfmt is still below version 1.0.
