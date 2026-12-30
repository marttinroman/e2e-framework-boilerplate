# STORY-E2E-002-2: UiBase and ApiBase wrappers (Layer 2) with auto-waiting

> **Épica:** [epic.md](../../epic.md) | **Trazabilidad:** US 2.2 → FR-005 | **Priority:** `P0 · Critical` | **Estado:** `Done` | **Ref:** PR #1

## User Story

As an SDET, I want `UiBase` and `ApiBase` (Layer 2) with robust Playwright wrappers and auto-waiting so that tests eliminate fixed sleeps and flakiness.

## Scope

- **In Scope:** `tests/components/ui/UiBase.ts`; `tests/components/api/ApiBase.ts`
- **Out of Scope:** Domain-specific Page Objects

## Acceptance Criteria (Gherkin)

```gherkin
Scenario: UiBase interacts with auto-waiting
  Given a visible and enabled input or button locator
  When fillField or clickElement executes
  Then it waits for visibility/enabled state without waitForTimeout
```

## Test Plan

- [acceptance-test-plan.md](./acceptance-test-plan.md)
