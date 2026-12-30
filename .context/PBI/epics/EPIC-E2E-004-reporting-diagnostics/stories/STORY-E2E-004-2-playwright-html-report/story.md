# STORY-E2E-004-2: Built-in Playwright HTML Report with zero external deps

> **Épica:** [epic.md](../../epic.md) | **Trazabilidad:** US 4.2 → FR-012 | **Priority:** `P1 · High` | **Estado:** `Done` | **Ref:** PR #1

## User Story

As a developer, I want native Playwright HTML Report (`open: never` in CI) so that I can inspect results even without Java/Allure CLI.

## Scope

- **In Scope:** HTML reporter config; `report:html` script
- **Out of Scope:** Custom HTML theme

## Acceptance Criteria (Gherkin)

```gherkin
Scenario: HTML report never blocks CI
  Given Playwright runs in CI
  When tests finish
  Then playwright-report/ is generated without trying to open a desktop browser
```

## Test Plan

- [acceptance-test-plan.md](./acceptance-test-plan.md)
