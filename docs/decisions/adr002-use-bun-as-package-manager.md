---
status: accepted
date: 2026-12-06
decision-makers: Raul Rosa
---
# Use Bun as the package manager

## Context and Problem Statement

The project used pnpm to install dependencies and run scripts. Installing and running scripts
should be quick, and the choice should match the rest of the toolchain. Which package manager
should the project use?

## Decision Drivers

* Speed of installs and of running scripts.
* A readable, reviewable lockfile.
* A built-in audit command for known vulnerabilities.
* One tool that also runs the scripts, so contributors need little setup.

## Considered Options

* pnpm (the previous setup)
* Bun
* npm

## Decision Outcome

Chosen option: "Bun", because it installs faster than pnpm, and speed was the main reason for
the change. It also covers what the project needs: a text lockfile (`bun.lock`), `bun audit`, and
a script runner.

### Consequences

* Good, because installs and script runs are fast.
* Good, because the lockfile is plain text and shows up clearly in a diff.
* Bad, because Bun is less common than npm and pnpm. Anyone cloning the repository needs Bun
  installed, and tools that assume npm or pnpm may need extra care.
* Bad, because the production build is still done by Vite on Node.js, so Bun only replaces the
  package manager and script runner, not the build.

## More Information

* [Bun](https://bun.sh/)
