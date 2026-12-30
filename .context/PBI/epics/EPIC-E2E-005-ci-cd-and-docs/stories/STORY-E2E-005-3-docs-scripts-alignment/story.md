# STORY-E2E-005-3: Keep AGENTS.md, business-data-map.md, and docs aligned with code

> **Épica:** [epic.md](../../epic.md) | **Trazabilidad:** US 5.3 → FR-016 | **Priority:** `P1 · High` | **Estado:** `Done` | **Ref:** PR #2

## User Story

As an SDET, I want `AGENTS.md` and `.context/business-data-map.md` kept accurate so that humans and AI agents share reliable project context.

## Scope

- **In Scope:** `AGENTS.md`; `.context/business-data-map.md`
- **Out of Scope:** Auto-generated API doc site

## Acceptance Criteria (Gherkin)

```gherkin
Scenario: Context docs reflect real architecture
  Given PR #2 is merged
  When reviewing AGENTS.md and business-data-map.md
  Then zero template placeholders remain and all KATA layers match tests/
```

## Test Plan

- [acceptance-test-plan.md](./acceptance-test-plan.md)
