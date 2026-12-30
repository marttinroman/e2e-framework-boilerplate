# STORY-E2E-001-3: Preconfigured strict TypeScript, ESLint, and Prettier checks

> **Épica:** [epic.md](../../epic.md) | **Trazabilidad:** US 1.3 → FR-003 | **Priority:** `P0 · Critical` | **Estado:** `Done` | **Ref:** PR #1

## User Story

As a developer, I want strict TypeScript, ESLint, and Prettier preconfigured so that code style and type errors are caught before running tests.

## Scope

- **In Scope:** `tsconfig.json` (`strict: true` + path aliases); `eslint.config.js`; `.prettierrc` & Husky `lint-staged`
- **Out of Scope:** Custom ESLint plugin authoring

## Acceptance Criteria (Gherkin)

```gherkin
Scenario: Static checks pass
  Given valid TypeScript, YAML, TOML, and JSON files
  When running bun run typecheck and bun run lint
  Then both commands exit with code 0
```

## Test Plan

- [acceptance-test-plan.md](./acceptance-test-plan.md)
