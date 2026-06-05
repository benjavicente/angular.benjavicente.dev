// @ts-check
/**
 * ESLint 9+ flat config: supplement for areas Oxlint does not cover yet.
 * Primary lint: `oxlint.config.mjs` + `pnpm run lint:oxlint`.
 *
 * @see docs/OXLINT-ESLINT-SPLIT.md
 */
import { defineConfig } from "eslint/config";
import angular from "angular-eslint";
import rxjs from "@smarttools/eslint-plugin-rxjs";
import tseslint from "typescript-eslint";

export default defineConfig([
  { ignores: ["dist/**", "coverage/**", "node_modules/**"] },

  {
    name: "eslint-supplement-typescript",
    files: ["**/*.ts"],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        projectService: true,
      },
    },
    plugins: {
      "@angular-eslint": angular.tsPlugin,
      "@smarttools/rxjs": rxjs,
    },
    processor: angular.processInlineTemplates,
    rules: {
      ...rxjs.configs.recommended.rules,
      "@angular-eslint/prefer-signals": "error",
      "@angular-eslint/no-uncalled-signals": "error",
      "@angular-eslint/no-experimental": "warn",
      "@angular-eslint/no-developer-preview": "warn",
    },
  },

  {
    name: "eslint-supplement-angular-templates",
    files: ["**/*.html"],
    extends: [...angular.configs.templateRecommended, ...angular.configs.templateAccessibility],
    rules: {
      "@angular-eslint/template/click-events-have-key-events": "warn",
    },
  },
]);
