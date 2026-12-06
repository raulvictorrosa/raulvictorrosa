# Architecture Decisions

This directory contains the architecture decision records of this project.

For new records, use [adr-template.md](adr-template.md) as the basis. The template is the full
[MADR](https://adr.github.io/madr/) 4.0.0 template.

## Process

1. Copy the template to `adrNNN-title.md`, using the next free number, and fill it in.
2. Check the Markdown with `npx markdownlint-cli2 "docs/**/*.md"`. The rules are in
   [.markdownlint-cli2.yaml](.markdownlint-cli2.yaml).
3. Open it in the same pull request as the change it describes.
