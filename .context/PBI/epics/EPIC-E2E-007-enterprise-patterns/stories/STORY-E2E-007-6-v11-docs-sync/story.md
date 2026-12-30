# STORY-E2E-007-6: Update README.md, PBI, and AGENTS.md for v1.1 & sharding dashboard

> **Épica:** [epic.md](../../epic.md) | **Trazabilidad:** Issue #13 | **Priority:** `P1 · High` | **Estado:** `In Progress` | **Ref:** Issue #13

## User Story

As a visitor or contributor, I want `README.md`, `.context/PBI/`, and `AGENTS.md` to document `storageState`, `@axe-core/playwright`, and CI sharding.

## Scope

- **In Scope:** `README.md` sharding diagram; `.context/PBI/` stories & test plans; `AGENTS.md` phase status
- **Out of Scope:** Video walkthrough recording

## Acceptance Criteria (Gherkin)

```gherkin
Scenario: Docs match v1.1 implementation
  Given all v1.1 features are implemented
  When reviewing README.md, AGENTS.md, and .context/PBI/
  Then every epic and story links cleanly to its test plan
```

## Test Plan

- [acceptance-test-plan.md](./acceptance-test-plan.md)
