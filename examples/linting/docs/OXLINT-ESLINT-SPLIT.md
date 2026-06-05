# Oxlint vs ESLint in this example

This package runs **two** linters on purpose:

1. **`pnpm run lint:oxlint`** — [Oxlint](https://oxc.rs/docs/guide/usage/linter.html) with built-in plugins and [JS plugins](https://oxc.rs/docs/guide/usage/linter/js-plugins.html) (alpha).
2. **`pnpm run lint:eslint`** — **ESLint** for anything Oxlint cannot run yet (template parsing, TypeScript **program** / **type-checker** usage inside ESLint rules).

Full check: **`pnpm run lint`** runs both (same as repo root `pnpm linting:lint`).

### Config file shapes (both are JS modules)

- **Oxlint** (`oxlint.config.mjs`): one **default export** from `defineConfig` (`oxlint`), using **ESLint v8–style** fields (`plugins`, `rules`, `ignorePatterns`, …). It is **not** an ESLint 9+ flat-config array.
- **ESLint** (`eslint.config.mjs`): **`defineConfig([...])`** from `eslint/config` — the **flat config** array (`ignores`, `files`, `rules`, …).

Ignore globs are set in each config (`ignorePatterns` in `oxlint.config.mjs`, `ignores` in `eslint.config.mjs`; ESLint also ignores `node_modules/`). Oxlint only auto-discovers `.oxlintrc.json` or `oxlint.config.ts`; this repo uses **`oxlint.config.mjs`** with **`-c oxlint.config.mjs`** in `lint:oxlint`.

---

## How to read the split (“JS” vs “TS” rules)

In practice:

- **Oxlint `jsPlugins`** execute ESLint rule code against the AST Oxlint already parsed. Rules that only need **syntax / scope / decorators / imports** can run there.
- Rules that call **`ESLintUtils.getParserServices`**, use **`program.getTypeChecker()`**, **`getTypeAtLocation`**, or similar **do not work** in `jsPlugins` today: **`sourceCode.parserServices` is `{}` on `.ts` files** ([oxc#19962](https://github.com/oxc-project/oxc/issues/19962)), so those rules **must stay on ESLint** with `typescript-eslint` + `projectService`.
- **Angular templates** (`.html` and inline `template:`) need **`@angular-eslint/template-parser`** and a non-TS AST. Oxlint’s JS plugin layer **does not support custom parsers** ([JS plugins](https://oxc.rs/docs/guide/usage/linter/js-plugins.html)); the matrix tracks Angular template linting under [oxc#15761](https://github.com/oxc-project/oxc/issues/15761).

**Different track (not `jsPlugins`):** Oxlint’s **native** type-aware pipeline ([type-aware linting](https://oxc.rs/docs/guide/usage/linter/type-aware)) uses **`oxlint-tsgolint`** and **`typescript/*`** rules and targets **TypeScript 7+**. That does **not** replace `getParserServices` inside arbitrary ESLint plugins. This Angular app uses **TypeScript ~5.9**; see [angular/angular#65806](https://github.com/angular/angular/issues/65806) for TS-go / Angular.

---

## Summary table

| Group                                             | Runs in Oxlint                                                                         | ESLint only                                                                                                                                     | Track in Oxlint / notes                                                                                                                                                                                                                                                            |
| ------------------------------------------------- | -------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **`@angular-eslint/*` (`.ts`, non–type-aware)** | Rules listed in `oxlint.config.mjs` (via `jsPlugins`: `@angular-eslint/eslint-plugin`) | Three rules that always need typed **`parserServices`** (see list below); **`prefer-signals`** could run in Oxlint too but stays on ESLint here | [oxc#19962](https://github.com/oxc-project/oxc/issues/19962) (`parserServices` for JS plugins), [oxc#18645](https://github.com/oxc-project/oxc/pull/18645), [blog: what JS plugins can’t do yet](https://oxc.rs/blog/2026-03-11-oxlint-js-plugins-alpha.html#what-it-can-t-do-yet) |
| **`@angular-eslint/template/*`**                | **None** — no Angular template parser in Oxlint                                        | **All** template rules (see list below) + inline templates via `processInlineTemplates`                                                         | [oxc#15761](https://github.com/oxc-project/oxc/issues/15761), [compatibility](https://oxc.rs/compatibility.html)                                                                                                                                                                   |
| **`@smarttools/rxjs/*`**                        | **None** — plugin is built around type services                                        | **All** RxJS rules (see list below); **this repo** enables the **`recommended`** subset in `eslint.config.mjs`                                  | Same as type-aware row: [oxc#19962](https://github.com/oxc-project/oxc/issues/19962)                                                                                                                                                                                               |
| **Native Oxlint `typescript/*` (type-aware)**   | Optional with **`oxlint-tsgolint`**, **TS 7+**                                         | N/A for this example                                                                                                                            | [Type-aware linting](https://oxc.rs/docs/guide/usage/linter/type-aware)                                                                                                                                                                                                            |

---

## Inventories (ESLint-only rules)

Versions pinned by this example: **`@angular-eslint/*` 21.3.1**, **`@smarttools/eslint-plugin-rxjs` 1.0.22**. Rule names are copied from published packages at those versions.

### `@angular-eslint` — needs TypeScript **program** / checker (`getParserServices`)

**Three rules** call **`getParserServices`** (or **`getTypeAtLocation`** / **`program.getTypeChecker()`**) from **`create()`** and **cannot** run under Oxlint `jsPlugins` until Oxlint exposes real `parserServices` on `.ts` ([oxc#19962](https://github.com/oxc-project/oxc/issues/19962)). Enabling them in **`oxlint.config.mjs`** throws instead of linting:

- `@angular-eslint/no-developer-preview`
- `@angular-eslint/no-experimental`
- `@angular-eslint/no-uncalled-signals`

**`@angular-eslint/prefer-signals`** is different: most of it is AST-only (legacy `@Input()` / `@ViewChild()`-style decorators, readonly heuristics). Typed services are only required if you set **`useTypeChecking: true`** for an edge case on **`preferReadonlySignalProperties`**. It _can_ run in Oxlint `jsPlugins`; this example still keeps it on **`eslint.config.mjs`** next to the three rules above.

### `@angular-eslint/template/*` — needs template parser + Angular HTML AST

**Template parsing / template linting is not supported in Oxlint** for this use case (custom parser). Every rule in **`@angular-eslint/eslint-plugin-template`** is ESLint-only here. Full rule id list (`@angular-eslint/template/…`):

`alt-text`, `attributes-order`, `banana-in-box`, `button-has-type`, `click-events-have-key-events`, `conditional-complexity`, `cyclomatic-complexity`, `elements-content`, `eqeqeq`, `i18n`, `interactive-supports-focus`, `label-has-associated-control`, `mouse-events-have-key-events`, `no-any`, `no-autofocus`, `no-call-expression`, `no-distracting-elements`, `no-duplicate-attributes`, `no-empty-control-flow`, `no-inline-styles`, `no-interpolation-in-attributes`, `no-negated-async`, `no-nested-tags`, `no-non-null-assertion`, `no-positive-tabindex`, `prefer-at-else`, `prefer-at-empty`, `prefer-built-in-pipes`, `prefer-class-binding`, `prefer-contextual-for-variables`, `prefer-control-flow`, `prefer-ngsrc`, `prefer-self-closing-tags`, `prefer-static-string-properties`, `prefer-template-literal`, `role-has-required-aria`, `table-scope`, `use-track-by-function`, `valid-aria`

**This example** turns on **`angular-eslint`’s `templateRecommended` + `templateAccessibility`** (and downgrades `click-events-have-key-events` to **warn** in `eslint.config.mjs`).

### `@smarttools/rxjs/*` — entire plugin is type-aware

Every rule uses the shared **`getTypeServices` / `getParserServices`** stack, so **none** of them can move to Oxlint `jsPlugins` today. Full rule id list (`@smarttools/rxjs/…`):

`ban-observables`, `ban-operators`, `finnish`, `just`, `macro`, `no-async-subscribe`, `no-compat`, `no-connectable`, `no-create`, `no-cyclic-action`, `no-exposed-subjects`, `no-finnish`, `no-ignored-error`, `no-ignored-notifier`, `no-ignored-observable`, `no-ignored-replay-buffer`, `no-ignored-subscribe`, `no-ignored-subscription`, `no-ignored-takewhile-value`, `no-implicit-any-catch`, `no-index`, `no-internal`, `no-nested-subscribe`, `no-redundant-notify`, `no-sharereplay`, `no-subclass`, `no-subject-unsubscribe`, `no-subject-value`, `no-subscribe-handlers`, `no-tap`, `no-topromise`, `no-unbound-methods`, `no-unsafe-catch`, `no-unsafe-first`, `no-unsafe-subject-next`, `no-unsafe-switchmap`, `no-unsafe-takeuntil`, `prefer-observer`, `suffix-subjects`, `throw-error`

**`recommended` in this repo** (subset enabled in `eslint.config.mjs`): `no-async-subscribe`, `no-create`, `no-ignored-notifier`, `no-ignored-replay-buffer`, `no-ignored-takewhile-value`, `no-implicit-any-catch`, `no-index`, `no-internal`, `no-nested-subscribe`, `no-redundant-notify`, `no-sharereplay`, `no-subject-unsubscribe`, `no-unbound-methods`, `no-unsafe-subject-next`, `no-unsafe-takeuntil`.

---

## What else runs in Oxlint (`oxlint.config.mjs`)

| Layer                           | Mechanism                                                                                     |
| ------------------------------- | --------------------------------------------------------------------------------------------- |
| Core                            | Built-in plugins: `typescript`, `unicorn`, `oxc`, `import`                                    |
| Angular **TS** (non–type-aware) | `jsPlugins`: `@angular-eslint/eslint-plugin` — see `oxlint.config.mjs` for the exact rule set |
| Imports                         | Native Oxlint **`import/*`** (`import/no-duplicates`, `import/first`)                         |
| Unused imports                  | `jsPlugins`: `eslint-plugin-unused-imports`                                                   |
| ESLint comments                 | `jsPlugins`: `@eslint-community/eslint-plugin-eslint-comments`                                |

---

## References

- [Oxlint JS plugins](https://oxc.rs/docs/guide/usage/linter/js-plugins.html) — custom parsers; type-aware ESLint rules.
- [Oxlint type-aware](https://oxc.rs/docs/guide/usage/linter/type-aware) — `oxlint-tsgolint`, TS 7+.
- [Oxlint & Oxfmt compatibility](https://oxc.rs/compatibility.html) — Angular template gap.
- [angular-eslint: Oxlint + @angular-eslint](https://github.com/angular-eslint/angular-eslint/discussions/2062).
- [angular/angular#65806](https://github.com/angular/angular/issues/65806) — TS7 / ts-go vs Angular.
