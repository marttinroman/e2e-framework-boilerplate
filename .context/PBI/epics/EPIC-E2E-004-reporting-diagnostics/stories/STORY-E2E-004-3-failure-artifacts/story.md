# STORY-E2E-004-3: Capture traces, screenshots, and videos only on failure/retry

> **Épica:** [epic.md](../../epic.md) | **Trazabilidad:** US 4.3 → FR-013 | **Priority:** `P1 · High` | **Estado:** `Done` | **Ref:** PR #1

## User Story

As a developer, I want traces, screenshots, and videos retained only on failure/retry so that CI debugging is fast without bloating storage.

## Scope

- **In Scope:** `trace: on-first-retry`; `screenshot: only-on-failure`; `video: retain-on-failure`
- **Out of Scope:** Recording full videos on passing runs

## Acceptance Criteria (Gherkin)

```gherkin
Scenario: Bounded failure diagnostics configured
  Given playwright.config.ts defines artifact retention policies
  When tests pass or fail
  Then heavy artifacts are saved only on failures/retries
```

## Test Plan

- [acceptance-test-plan.md](./acceptance-test-plan.md)
