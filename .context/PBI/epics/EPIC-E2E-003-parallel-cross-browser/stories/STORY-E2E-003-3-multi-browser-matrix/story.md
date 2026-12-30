# STORY-E2E-003-3: Parallel cross-browser execution (Chromium, Firefox, WebKit)

> **Épica:** [epic.md](../../epic.md) | **Trazabilidad:** US 3.3 → FR-010 | **Priority:** `P0 · Critical` | **Estado:** `Done` | **Ref:** PR #1

## User Story

As an SDET, I want tests configured for `chromium`, `firefox`, and `webkit` in parallel so that cross-browser regressions are caught in CI.

## Scope

- **In Scope:** `projects` configuration in `playwright.config.ts`; CI matrix strategy
- **Out of Scope:** Mobile device cloud emulators

## Acceptance Criteria (Gherkin)

```gherkin
Scenario: Cross-browser matrix runs in CI
  Given a PR is opened against main
  When GitHub Actions runs E2E matrix
  Then Chromium, Firefox, and WebKit all pass independently
```

## Test Plan

- [acceptance-test-plan.md](./acceptance-test-plan.md)
