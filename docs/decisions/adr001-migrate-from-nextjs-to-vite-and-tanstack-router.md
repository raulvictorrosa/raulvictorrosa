---
status: accepted
date: 2026-12-06
decision-makers: Raul Rosa
---
# Migrate from Next.js to Vite and TanStack Router

## Context and Problem Statement

The site was built with Next.js 14 (App Router) and deployed on Vercel. It has no server-side
needs: no API routes, no database, no per-request data. Every page can be produced at build time.
Next.js is designed around a server, and the static export mode is a restricted subset of it. Is it
still the right foundation for a static personal site?

## Decision Drivers

* The site is static, so a build tool and a client-side router are enough.
* Routes, including typed and validated search parameters, should be simple to define and check.
* Using the same stack in professional projects makes the choices easier to reason about and keep
  consistent.
* A smaller toolchain is easier to understand and maintain by one person.

## Considered Options

* Stay on Next.js and use its static export (`output: 'export'`)
* Vite with TanStack Router
* Another static site generator (for example Astro)

## Decision Outcome

Chosen option: "Vite with TanStack Router", because the site only needs a static client-side
application, and this stack gives file-based routes with type-safe links and validated search
parameters without a server framework around them. In a professional project I tried Next.js
with static export and went back to a client-side router, because the static mode gets in the way
of dynamic routes, redirects and rewrites. I found a static site easier to control with TanStack
Router and wanted to use the same approach here.

Next.js can export a static site, but that mode turns off several framework features, among them
rewrites, redirects, headers, middleware and the default image optimisation. That left the site
using a server-oriented framework with its server features switched off. With Vite and TanStack
Router the output is static from the start, redirects can be written in the routes with
`redirect()`, and rewrites and headers are set in the hosting configuration (`vercel.json`).

### Consequences

* Good, because routing is explicit and typed. The technology filter on the Skills and Experience
  pages uses a validated `t` search parameter.
* Good, because the dev server and the build are fast, and the toolchain has fewer moving parts.
* Bad, because the site is now a single-page application. The first HTML response is an empty shell
  that is filled by JavaScript, so link previews and crawlers that do not run scripts only see
  what is in `index.html`.
* Bad, because deep links need a rewrite to `index.html`, which is configured in `vercel.json`.

## More Information

* [TanStack Router](https://tanstack.com/router)
* [Next.js static exports](https://nextjs.org/docs/app/guides/static-exports)
