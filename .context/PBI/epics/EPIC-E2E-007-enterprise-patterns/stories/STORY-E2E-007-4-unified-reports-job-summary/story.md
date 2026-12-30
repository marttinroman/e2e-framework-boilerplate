# STORY-E2E-007-4: Unified sharded Allure Report & GitHub Actions Job Summary dashboard

> **Épica:** [epic.md](../../epic.md) | **Trazabilidad:** Issue #11 | **Priority:** `P0 · Critical` | **Estado:** `In Progress` | **Ref:** Issue #11

## User Story

As an Engineering Manager, I want all sharded Allure results merged into one report with a clear `$GITHUB_STEP_SUMMARY` dashboard and live Pages demo.

## Scope

- **In Scope:** `scripts/ci-shard-summary.ts`; `environment.properties` in merged Allure report; Sharded `pages-allure.yml` pipeline
- **Out of Scope:** Historical trend database backend

## Acceptance Criteria (Gherkin)

```gherkin
Scenario: Job Summary dashboard renders shard breakdown
  Given merged-allure-results contains results from all shards
  When scripts/ci-shard-summary.ts executes
  Then Markdown metrics and per-project table are appended to GITHUB_STEP_SUMMARY
```

## Test Plan

- [acceptance-test-plan.md](./acceptance-test-plan.md)
