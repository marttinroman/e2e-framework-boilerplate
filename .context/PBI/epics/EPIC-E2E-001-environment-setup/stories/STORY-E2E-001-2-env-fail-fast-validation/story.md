# STORY-E2E-001-2: Configure URLs and credentials via .env with fail-fast validation

> **Épica:** [epic.md](../../epic.md) | **Trazabilidad:** US 1.2 → FR-002 | **Priority:** `P0 · Critical` | **Estado:** `Done` | **Ref:** PR #1

## User Story

As an SDET, I want to configure `BASE_URL`, `API_BASE_URL`, timeouts, and test credentials via `.env` based on `.env.example` so that no secrets are hardcoded.

## Scope

- **In Scope:** `.env.example` template; `TestContext` URL & timeout validation; `.gitignore` exclusion for `.env`
- **Out of Scope:** External Vault / Secrets Manager integration

## Acceptance Criteria (Gherkin)

```gherkin
Scenario: Invalid BASE_URL fails fast
  Given BASE_URL is set to an invalid string
  When TestContext initializes
  Then it throws a descriptive error referencing .env.example before opening a browser
```

## Test Plan

- [acceptance-test-plan.md](./acceptance-test-plan.md)
