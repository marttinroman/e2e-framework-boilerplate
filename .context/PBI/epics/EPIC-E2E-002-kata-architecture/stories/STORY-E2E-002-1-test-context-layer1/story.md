# STORY-E2E-002-1: TestContext base class (Layer 1) with config and Faker

> **Épica:** [epic.md](../../epic.md) | **Trazabilidad:** US 2.1 → FR-004 | **Priority:** `P0 · Critical` | **Estado:** `Done` | **Ref:** PR #1

## User Story

As an SDET, I want `TestContext` (Layer 1) to centralize validated config and `@faker-js/faker` so that agnostic utilities are shared across UI and API layers.

## Scope

- **In Scope:** `tests/components/TestContext.ts`; EnvironmentConfig interface & overrides
- **Out of Scope:** Browser `Page` or domain-specific helpers

## Acceptance Criteria (Gherkin)

```gherkin
Scenario: TestContext exposes validated config and Faker
  Given TestContext is instantiated
  When tests access ctx.config and ctx.faker
  Then URLs are normalized and Faker produces synthetic data
```

## Test Plan

- [acceptance-test-plan.md](./acceptance-test-plan.md)
