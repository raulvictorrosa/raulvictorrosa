---
status: accepted
date: 2026-12-14
decision-makers: Raul Rosa
---
# Organise the source code with Feature-Sliced Design

## Context and Problem Statement

The source was grouped by the kind of file: `components`, `pages`, `routes` and `data`. Nothing said
which of them could import which, and `data/portfolio.ts` held the content of every page in one
file. The site is small, but it is public and it will keep growing. How should the code be organised
so that the place of each file, and what it may depend on, is clear?

## Decision Drivers

* A written rule for where new code goes and which modules may import it.
* A rule that a tool can check, instead of relying on review.
* Content next to the code that uses it, ready to be loaded from a backend later.
* The repository is public, so its structure is also a way to show how I work.

## Considered Options

* Keep the folders by kind of file
* Group the code by page
* Feature-Sliced Design (FSD)

## Decision Outcome

Chosen option: "Feature-Sliced Design", because it defines the layers and the direction of the
imports, and [Steiger](https://github.com/feature-sliced/steiger) checks both.

The layers in use are `app`, `pages`, `widgets`, `features`, `entities` and `shared`. Code stays in
its page until a second consumer needs it. Each slice exposes a public API in its `index.ts`, and
`shared/ui` has one for the whole segment, so the shadcn/ui files can stay flat.

### Consequences

* Good, because a module may only import from the layers below it, and CI enforces it.
* Good, because what is shared between pages is visible from the folder names.
* Bad, because the content is no longer in one file: it is now in the entities, the technology
  filter and the education page.
* Bad, because a site this small gets more folders and `index.ts` files than it strictly needs.

### Confirmation

`bun run lint:fsd` runs Steiger with the recommended FSD rules. It runs in GitHub Actions, so a
violation blocks the merge (see [ADR006](adr006-test-with-bun-and-check-with-github-actions.md)).

## More Information

* [Feature-Sliced Design](https://feature-sliced.design/)
* The components of [ADR004](adr004-replace-chakra-ui-with-tailwind-css-and-shadcn-ui.md) moved from
  `src/components/ui` to `src/shared/ui`.
