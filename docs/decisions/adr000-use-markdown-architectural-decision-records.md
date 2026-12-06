---
status: accepted
date: 2026-12-06
decision-makers: Raul Rosa
---
# Use Markdown Architectural Decision Records

## Context and Problem Statement

This repository is public, and its technical choices are part of what a reader comes to see.
Commit messages say what changed, but rarely which alternatives existed or why one of them won.
How should those decisions be recorded?

## Decision Drivers

* Readers should understand a decision without digging through the Git history.
* Records should live next to the code and be reviewed like code.
* The format should be light enough for a one-person project.
* The context should be available to people and to AI coding agents working on the repository.

## Considered Options

* [MADR](https://adr.github.io/madr/) 4.0.0, the Markdown Architectural Decision Records
* [Michael Nygard's template](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions)
* No convention: commit messages and pull request descriptions only

## Decision Outcome

Chosen option: "MADR 4.0.0", because it is plain Markdown kept in the repository, it makes the
considered options and their trade-offs explicit, and its optional sections can be dropped when a
decision is small.

### Consequences

* Good, because each decision stays traceable next to the code it affects.
* Bad, because records only help if they are written together with the change.

## More Information

New records start from [adr-template.md](adr-template.md). General information about architecture
decision records is available at <https://adr.github.io/>.
