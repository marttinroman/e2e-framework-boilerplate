# STORY-E2E-007-3: Playwright CI sharding (2x3 matrix) with blob report merging

> **Épica:** [epic.md](../../epic.md) | **Trazabilidad:** Issue #10 | **Priority:** `P0 · Critical` | **Estado:** `In Progress` | **Ref:** Issue #10

## User Story

As a DevOps/QA Lead, I want Playwright E2E tests sharded across a `2 × 3` matrix with `blob` reporting so that large suites scale horizontally in CI.

## Scope

- **In Scope:** `blob` reporter in `playwright.config.ts`; `shard: [1, 2]` × `[chromium, firefox, webkit]` matrix; `workflow_dispatch` shard count input; `playwright merge-reports` step
- **Out of Scope:** Distributed Kubernetes test grid

## Acceptance Criteria (Gherkin)

```gherkin
Scenario: Sharded blobs merge into one HTML report
  Given 6 sharded E2E jobs upload unique blob-report artifacts
  When merge-reports runs
  Then playwright merge-reports produces a single unified playwright-report/
```

## Test Plan

- [acceptance-test-plan.md](./acceptance-test-plan.md)
