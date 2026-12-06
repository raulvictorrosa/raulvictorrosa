---
status: accepted
date: 2026-12-06
decision-makers: Raul Rosa
---
# Replace Chakra UI with Tailwind CSS and shadcn/ui

## Context and Problem Statement

The interface was built with Chakra UI 2, which brings Emotion as its styling engine and ships its
components as a dependency. The site is being redesigned, and the styling approach should fit the
new design. Which styling and component approach should the project use?

## Decision Drivers

* Ownership of the components: being able to read and change them, instead of depending on the
  ones a library ships.
* A simple way to style and compose components.
* The same approach as in my professional projects, where Tailwind CSS is already in use.
* The repository is public, so the tools it uses are also a way to show what I know.

## Considered Options

* Keep Chakra UI
* Tailwind CSS with shadcn/ui
* Plain CSS

## Decision Outcome

Chosen option: "Tailwind CSS with shadcn/ui", because styling stays next to the markup with a
small, predictable set of utilities, and shadcn/ui copies the components into the repository
(`src/components/ui`). They then belong to the project and can be changed freely, while Chakra UI
would keep them inside a dependency. Icons come from lucide-react, which shadcn/ui uses by default.

### Consequences

* Good, because the component source is in the repository and can be adapted to the design.
* Good, because there is no runtime styling engine: Tailwind produces plain CSS at build time.
* Good, because the stack matches what I use professionally.
* Bad, because components copied from shadcn/ui are not updated with the package. Updates are made
  by hand.
* Bad, because long class lists make the markup busier than a component API would.

## More Information

* [Tailwind CSS](https://tailwindcss.com/)
* [shadcn/ui](https://ui.shadcn.com/)
