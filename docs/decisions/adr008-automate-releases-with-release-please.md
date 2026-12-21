---
status: accepted
date: 2026-12-21
decision-makers: Raul Rosa
---
# Automate releases with release-please

## Context and Problem Statement

The site had no tags, releases or changelog, so there was no record of what changed between two
points in time. Three things make up that record:

* A **Git tag** is a name for one commit, such as `v1.1.0`. An annotated tag also stores an author,
  a date and a message. Tags are not sent by a plain `git push`.
* A **GitHub release** is a page attached to a tag, with release notes. It is GitHub's, not Git's.
* A **changelog** is a file in the repository (`CHANGELOG.md`) that lists the changes per version.

Versions follow Semantic Versioning, read for a website: `fix` raises the patch number, `feat` the
minor one, and a breaking change (`!`) the major one, which here means a redesign. With squash
merges, the pull request title is the commit that decides it (see
[ADR007](adr007-lint-pull-request-titles-with-commitlint.md)). How should the tags and the changelog
be produced?

## Decision Drivers

* No manual steps to remember, apart from deciding when to release.
* The version and the notes can be reviewed before they are published.
* Works with the protected `main` branch: every change goes through a pull request.

## Considered Options

* [release-please](https://github.com/googleapis/release-please)
* [Changesets](https://github.com/changesets/changesets)
* [git-cliff](https://git-cliff.org)
* [`gh release create --generate-notes`](https://cli.github.com/manual/gh_release_create)
* Tags and changelog by hand

## Decision Outcome

Chosen option: "release-please", because it keeps a release pull request up to date on its own, and
merging that pull request is the whole release: it updates `CHANGELOG.md` and the version in
`package.json`, then creates the tag and the GitHub release.

Only `feat`, `fix` and breaking changes open a release pull request. `chore`, `docs`, `ci` and
`refactor` alone do not.

### Major versions

A major version is never raised on its own: a change has to be declared as breaking.

* With release-please, the commit says so, with `!` after the type (`feat!: redesign the site`) or
  with a `BREAKING CHANGE:` footer in the body of the squash commit.
* With Changesets, the file added by the pull request says so, by choosing `major` for the package.
  It does not read the `!` of the commit.

### Consequences

* Good, because releasing is reviewing and merging a pull request.
* Good, because the changelog goes through the same checks as any other change.
* Bad, because it needs a personal access token in the `RELEASE_PLEASE_TOKEN` secret, which expires
  and must be renewed. A pull request opened with `GITHUB_TOKEN` triggers no workflows, so the
  required checks would never run on it.
* Bad, because `CHANGELOG.md` needs its own markdownlint rules (`MD012` off, `MD024` for sibling
  headings only).
* Neutral, because `1.0.0` is a baseline with no tag: the changelog starts at the commit set in
  `bootstrap-sha`.

### Confirmation

After a `feat` or `fix` reaches `main`, the `Release` workflow opens a release pull request.

## Pros and Cons of the Options

### release-please

* Good, because it needs no dependency in the project: it runs as a GitHub Action.
* Good, because the release pull request previews the version and the notes.
* Bad, because it depends on a token and follows its own changelog format.

### Changesets

Each pull request adds a small file in `.changeset/` with the kind of version bump and the text of the
change. A release pull request gathers those files.

* Good, because one change can raise several packages differently, with a longer text written for
  users. It suits monorepos.
* Bad, because every pull request that should be released needs that extra file, although the title
  already says the same.
* Bad, because it adds a devDependency, and this repository has one package that is not published.

### git-cliff

A command-line tool that writes a changelog from the Git history.

* Good, because it runs locally, needs no token and its templates are very flexible.
* Bad, because it only writes the changelog: the version, the tag, the release and the pull request
  still need scripts or manual steps.

### `gh release create --generate-notes`

* Good, because it needs no setup and no dependency.
* Bad, because it is manual and writes no `CHANGELOG.md`.

### Tags and changelog by hand

* Good, because there is nothing to configure.
* Bad, because it is easy to forget, and the file drifts from what was merged.
