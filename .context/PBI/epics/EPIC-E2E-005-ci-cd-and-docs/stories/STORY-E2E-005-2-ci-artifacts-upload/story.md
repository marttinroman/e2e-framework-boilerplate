# STORY-E2E-005-2: Upload downloadable reports and failure artifacts in CI

> **Épica:** [epic.md](../../epic.md) | **Trazabilidad:** US 5.2 → FR-015 | **Priority:** `P0 · Critical` | **Estado:** `Done` | **Ref:** PR #1

## User Story

As a developer, I want CI to upload reports and failure artifacts with `if: always()` so that I can diagnose failures without reproducing locally.

## Scope

- **In Scope:** `actions/upload-artifact@v4`; `if: always()`; 7–14 day retention policy
- **Out of Scope:** External S3 artifact storage

## Acceptance Criteria (Gherkin)

```gherkin
Scenario: Artifacts uploaded even on failure
  Given a CI test job exits non-zero
  When the workflow proceeds
  Then report and failure artifacts remain downloadable from GitHub Actions
```

## Test Plan

- [acceptance-test-plan.md](./acceptance-test-plan.md)
