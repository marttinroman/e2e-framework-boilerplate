# STORY-E2E-002-3: Example Page Object with Atomic Test Components (Layer 3)

> **Épica:** [epic.md](../../epic.md) | **Trazabilidad:** US 2.3 → FR-006 | **Priority:** `P0 · Critical` | **Estado:** `Done` | **Ref:** PR #1

## User Story

As a developer, I want an example `DemoAppPage` implementing Atomic Test Components (ATCs) so that I know where to place locators and mini-flows.

## Scope

- **In Scope:** `tests/components/ui/DemoAppPage.ts`; Equivalence partitioning ATCs (`loginSuccessfully`, `loginWithInvalidCredentials`)
- **Out of Scope:** Multi-page Steps chains (future v1.2 example)

## Acceptance Criteria (Gherkin)

```gherkin
Scenario: Valid and invalid login ATCs verify component assertions
  Given DemoAppPage is injected via fixture
  When loginSuccessfully or loginWithInvalidCredentials runs
  Then the matching role=status or role=alert banner is asserted
```

## Test Plan

- [acceptance-test-plan.md](./acceptance-test-plan.md)
