# STORY-E2E-007-2: @axe-core/playwright WCAG 2.1 A/AA accessibility checks

> **Épica:** [epic.md](../../epic.md) | **Trazabilidad:** Issue #9 | **Priority:** `P1 · High` | **Estado:** `In Progress` | **Ref:** Issue #9

## User Story

As a QA Lead, I want automated WCAG 2.1 A/AA accessibility checks using `@axe-core/playwright` so that critical/serious violations fail CI before merge.

## Scope

- **In Scope:** `@axe-core/playwright` devDependency; `tests/e2e/accessibility.spec.ts`; JSON scan attachment in Allure/HTML report
- **Out of Scope:** Manual screen-reader audit

## Acceptance Criteria (Gherkin)

```gherkin
Scenario: Login page passes WCAG 2.1 A/AA automated scan
  Given the demo login page is rendered
  When AxeBuilder runs with tags wcag2a and wcag2aa
  Then 0 critical or serious violations are reported and axe-results.json is attached
```

## Test Plan

- [acceptance-test-plan.md](./acceptance-test-plan.md)
