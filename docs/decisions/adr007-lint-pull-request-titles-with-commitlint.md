---
status: accepted
date: 2026-12-21
decision-makers: Raul Rosa
---
# Lint pull request titles with commitlint

## Context and Problem Statement

The repository only accepts squash merges, and the pull request title becomes the commit message on
`main`. Release tooling will read those messages to pick the next version and write the changelog,
and a message outside the Conventional Commits format would be left out without any warning. What
should be checked, and where?

## Decision Drivers

* Only what reaches `main` matters: the title, not the commits inside a branch.
* Linting the title must not re-run the other checks, and editing the title must not either.
* Few dependencies and no local git hooks.

## Considered Options

* commitlint on the pull request title, in its own workflow
* commitlint on the pull request title, as a step of the existing CI job
* commitlint on every commit of the pull request
* commitlint in a local `commit-msg` git hook (husky)
* No check

## Decision Outcome

Chosen option: "commitlint on the pull request title, in its own workflow", because the title is the
only message that survives the squash, and a workflow of its own runs in seconds without repeating
the other checks.

The config extends `@commitlint/config-conventional` and turns `subject-case` off (`[0]`). That rule
forbids a capital first letter in the subject, and titles here start with one ("feat: Add icons").
Turning it off means both cases pass; it does not require a capital letter.

### Consequences

* Good, because a title outside the format fails the pull request before the merge.
* Good, because the pull request title is passed through an environment variable, so it is never
  interpolated into the shell command.
* Bad, because two devDependencies are added (`@commitlint/cli` and `@commitlint/config-conventional`).
* Good, because editing the title runs only this workflow, not the lint, type and test steps.
* Bad, because the `Lint pull request title` check is not required by the branch ruleset, so a bad
  title can still be merged until that check is added to it.

### Confirmation

The `Lint pull request title` check from `.github/workflows/pr-title.yml` fails on a title such as `Add icons`
(`type-empty`, `subject-empty`) and passes on `feat: Add icons`.

## Pros and Cons of the Options

### commitlint on the pull request title, in its own workflow

* Good, because it checks exactly what becomes the commit on `main`.
* Good, because it is independent of the other checks and fast: no other step waits for it, and a
  title edit re-runs only this one.
* Bad, because it installs the dependencies in a second job.
* Bad, because the feedback comes on the pull request, not at `git commit`.

### commitlint on the pull request title, as a step of the existing CI job

* Good, because the ruleset already requires that check.
* Bad, because every title edit re-runs the whole job (lint, types, tests, build).
* Bad, because a title error shows up mixed with the other steps.

### commitlint on every commit of the pull request

* Bad, because squash discards those commits, so a failure would block something that never reaches
  `main`.
* Neutral, because it would matter only if the repository moved to rebase or merge commits; revisit
  then.

### commitlint in a local `commit-msg` git hook (husky)

* Good, because the feedback is immediate.
* Bad, because it checks the branch commits, which squash discards, and adds husky as a dependency.

### No check

* Good, because there is nothing to maintain.
* Bad, because a badly named title silently drops a change from the changelog.
