# Acceptance Test Plan — STORY-E2E-002-2

> **Fase 5: Shift-Left Testing** | **Story:** [story.md](./story.md) | **Epic Test Plan:** [feature-test-plan.md](../../feature-test-plan.md)  
> **Triage Decision:** `HIGH (Score 8)` | **Ref:** PR #1

## Test Cases

| ID | Type | Description / Expected Result | Level |
| --- | --- | --- | --- |
| `TC-002-2-01` | Happy Path | `UiBase.gotoPath` normalizes relative paths and awaits `domcontentloaded` | E2E |
| `TC-002-2-02` | Happy Path | `ApiBase.get` sends requests against `config.apiBaseUrl` without browser | API |
| `TC-002-2-03` | Standards | Zero occurrences of `waitForTimeout` in `tests/components/` | Static Review |

## Entry / Exit Criteria

- **Entry:** Story criteria defined, SRS/PRD context reviewed, local demo app available.
- **Exit:** All automated checks pass in CI (`typecheck`, `lint`, relevant E2E/API/a11y project) and documentation matches implementation.
