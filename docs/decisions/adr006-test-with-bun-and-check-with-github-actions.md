---
status: accepted
date: 2026-12-18
decision-makers: Raul Rosa
---
# Test with `bun test` and check pull requests with GitHub Actions

## Context and Problem Statement

The site had no tests, and the linters ran inside the Vercel build command. A lint error showed up
as a failed deployment, and nothing checked behaviour before Renovate merged a patch update on its
own. How should the code be tested, and where should the checks run?

## Decision Drivers

* Fast feedback, locally and on a pull request.
* A failing check blocks the merge and says which step failed.
* Few dependencies.

## Considered Options

* `bun test`, with Testing Library and happy-dom for components
* Vitest, with Testing Library and jsdom or happy-dom
* End-to-end tests with Playwright

## Decision Outcome

Chosen option: "`bun test`", because Bun is already the package manager and its runner is clearly
faster: a sample of three tests took about 0.2 s, against 1.1 s with Vitest.

GitHub Actions runs the type check, the three linters and the tests. The ruleset of the main branch
requires that check, and the Vercel build command only builds.

End-to-end tests are left out: the site is small and static, and the component tests render the real
routes.

### Consequences

* Good, because the whole suite runs in about a second.
* Good, because the checks protect every merge, including the automatic ones.
* Bad, because `bun test` does not use the Vite configuration. The `@` alias is repeated in
  `tsconfig.json`, and code that depends on Vite features would need extra setup.
* Bad, because no test runs in a real browser, so layout and view transitions are not covered.

### Confirmation

The `Lint and test` job in `.github/workflows/ci.yml` must pass before a pull request is merged.
