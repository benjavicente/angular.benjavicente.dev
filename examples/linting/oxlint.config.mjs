/**
 * Oxlint project config (ESLint-v8–shaped root object: plugins, rules, ignorePatterns).
 * Not the same shape as ESLint 9+ flat config arrays — Oxlint documents compatibility with `eslintrc.json` fields.
 *
 * Auto-discovery looks for `.oxlintrc.json` or `oxlint.config.ts` only; this file is loaded via `-c` (see `package.json`).
 *
 * @see https://oxc.rs/docs/guide/usage/linter/config
 * @see docs/OXLINT-ESLINT-SPLIT.md
 */
import { defineConfig } from "oxlint";

export default defineConfig({
  plugins: ["typescript", "unicorn", "oxc", "import"],
  categories: { correctness: "error" },
  ignorePatterns: ["dist/**", "coverage/**"],
  env: { builtin: true, browser: true },
  jsPlugins: [
    "@angular-eslint/eslint-plugin",
    "eslint-plugin-unused-imports",
    "@eslint-community/eslint-plugin-eslint-comments",
  ],
  rules: {
    "no-unused-vars": "off",

    "@angular-eslint/contextual-lifecycle": "error",
    "@angular-eslint/no-empty-lifecycle-method": "error",
    "@angular-eslint/no-input-rename": "error",
    "@angular-eslint/no-inputs-metadata-property": "error",
    "@angular-eslint/no-output-native": "error",
    "@angular-eslint/no-output-on-prefix": "error",
    "@angular-eslint/no-output-rename": "error",
    "@angular-eslint/no-outputs-metadata-property": "error",
    "@angular-eslint/prefer-inject": "error",
    "@angular-eslint/prefer-standalone": "error",
    "@angular-eslint/use-pipe-transform-interface": "error",
    "@angular-eslint/use-lifecycle-interface": "warn",
    "@angular-eslint/prefer-on-push-component-change-detection": "error",
    "@angular-eslint/relative-url-prefix": "error",
    "@angular-eslint/directive-selector": [
      "error",
      { type: "attribute", prefix: "app", style: "camelCase" },
    ],
    "@angular-eslint/component-selector": [
      "error",
      { type: "element", prefix: "app", style: "kebab-case" },
    ],

    "unused-imports/no-unused-imports": "error",
    "unused-imports/no-unused-vars": [
      "warn",
      {
        vars: "all",
        varsIgnorePattern: "^_",
        args: "after-used",
        argsIgnorePattern: "^_",
      },
    ],

    "import/no-duplicates": "error",
    "import/first": "error",

    "@eslint-community/eslint-comments/no-unused-disable": "error",
  },
});
