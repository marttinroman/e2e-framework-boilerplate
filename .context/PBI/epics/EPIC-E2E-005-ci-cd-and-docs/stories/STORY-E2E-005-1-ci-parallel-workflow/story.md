# STORY-E2E-005-1: GitHub Actions CI workflow with static gate and parallel matrix

> **Épica:** [epic.md](../../epic.md) | **Trazabilidad:** US 5.1 → FR-014 | **Priority:** `P0 · Critical` | **Estado:** `Done` | **Ref:** PR #1

## User Story

As an Engineering Manager, I want `.github/workflows/ci.yml` to gate PRs on `typecheck`, `lint`, and parallel cross-browser E2E runs.

## Scope

- **In Scope:** `static-checks` job; `e2e` matrix job; Least-privilege `contents: read`
- **Out of Scope:** Self-hosted runner orchestration

## Acceptance Criteria (Gherkin)

```gherkin
Scenario: Static checks block broken PRs
  Given a PR introduces a TypeScript or ESLint error
  When CI triggers
  Then static-checks fails and skips the E2E matrix
```

## Test Plan

- [acceptance-test-plan.md](./acceptance-test-plan.md)
