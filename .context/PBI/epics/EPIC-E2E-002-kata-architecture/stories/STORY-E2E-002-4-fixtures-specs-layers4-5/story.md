# STORY-E2E-002-4: Typed TestFixture (Layer 4) and clean Spec Files (Layer 5)

> **Épica:** [epic.md](../../epic.md) | **Trazabilidad:** US 2.4 → FR-007 | **Priority:** `P0 · Critical` | **Estado:** `Done` | **Ref:** PR #1

## User Story

As an SDET, I want typed `TestFixture` dependency injection (`{ ctx, ui, api }`) delivering isolated contexts to `Spec Files` so that parallel execution has zero shared state.

## Scope

- **In Scope:** `tests/components/TestFixture.ts`; `tests/e2e/smoke.spec.ts`
- **Out of Scope:** Global mutable singleton state

## Acceptance Criteria (Gherkin)

```gherkin
Scenario: Isolated fixtures execute in parallel
  Given smoke.spec.ts runs with fullyParallel enabled
  When UI and API tests execute across workers
  Then each test receives an isolated context with clean teardown
```

## Test Plan

- [acceptance-test-plan.md](./acceptance-test-plan.md)
