# Linting example (`@examples/linting`)

Demonstrates **Oxlint-first** linting for an Angular app, with **ESLint only where Oxlint cannot run the rule yet** (templates, type-aware `@angular-eslint` rules, and the whole `@smarttools/eslint-plugin-rxjs` pack).

## Commands

| Script                 | What it runs                                          |
| ---------------------- | ----------------------------------------------------- |
| `pnpm lint`            | **Oxlint** then **ESLint** (full check)               |
| `pnpm run lint:oxlint` | Oxlint only (`oxlint.config.mjs`)                     |
| `pnpm run lint:eslint` | ESLint only (`eslint.config.mjs` — supplement)        |
| `pnpm ng lint`         | ESLint supplement only (same config as `lint:eslint`) |

From monorepo root: `pnpm linting:lint` → `pnpm --filter @examples/linting run lint`.

## Why two tools?

See **[docs/OXLINT-ESLINT-SPLIT.md](docs/OXLINT-ESLINT-SPLIT.md)** for:

- A **summary table** grouping **`@angular-eslint` (TS vs templates)** and **`@smarttools/rxjs`**, with **Oxlint tracking issues** ([oxc#19962](https://github.com/oxc-project/oxc/issues/19962), [oxc#15761](https://github.com/oxc-project/oxc/issues/15761), etc.).
- Full **ESLint-only** rule inventories (type-checker rules, every `template/*` rule, every RxJS rule; which subset is **`recommended`** here).
- Why **Oxlint native `--type-aware`** is not a drop-in here (**TypeScript 7+** vs Angular on **TS ~5.9**, [angular/angular#65806](https://github.com/angular/angular/issues/65806)).

## Oxlint stack (summary)

- Built-in: `typescript`, `unicorn`, `oxc`, `import`.
- JS plugins (alpha): `@angular-eslint/eslint-plugin`, `eslint-plugin-unused-imports`, `@eslint-community/eslint-plugin-eslint-comments`.

## ESLint supplement (summary)

- **`*.ts`:** `@smarttools/eslint-plugin-rxjs` **recommended** + type-aware `@angular-eslint` rules (`prefer-signals`, `no-uncalled-signals`, `no-experimental`, `no-developer-preview`) + `processInlineTemplates`.
- **`*.html`:** `@angular-eslint/template-*` (recommended + accessibility + one extra warn).

## Sample code

[`src/app/demos/ticker.service.ts`](src/app/demos/ticker.service.ts) — RxJS patterns exercised by **ESLint-only** RxJS rules.
