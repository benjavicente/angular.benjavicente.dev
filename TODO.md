# TODO

## Website (Astro)

- Flesh out the home page with an overview and links into the deeper pages.
- Expand `angular-differences` with structured comparisons the site is meant to cover.
- Expand `recommendations` with curated guidance and references.
- Add typography utilities or MDX if long-form writing becomes the default format.
- Wire automated checks (lint/format) for the `website` package in CI.

## State of Angular

- **Linting** — `examples/linting` covers ESLint + angular-eslint + RxJS; optional follow-up: Oxlint on TS-only, CI wiring, or NgRx rules.
- **Bundling** — document Angular CLI / esbuild behavior and any experimental rolldown or alternative bundler notes worth tracking.
- **TanStack** — evaluate TanStack Query / Router / Table with Angular signals and document supported patterns.
- **Formatting** — extend oxfmt probes with more Angular syntax (control flow, defer blocks, i18n attributes) and capture any parser failures.
- Add “last verified” dates and pinned tool versions beside each section.

## Examples

- Add additional `examples/*` packages that mirror each State of Angular section (bundling, TanStack); linting example exists at `examples/linting`.
- Decide on shared workspace tooling (root ESLint, shared tsconfig bases, changesets).
- Consider pinning oxfmt / Angular versions in the prose when behavior is version-sensitive.

## Repository

- Initialize git when you are ready for version control and add CI (GitHub Actions or similar).
- Run `pnpm approve-builds` locally if installs skip `sharp` / `esbuild` postinstall scripts and builds fail.
