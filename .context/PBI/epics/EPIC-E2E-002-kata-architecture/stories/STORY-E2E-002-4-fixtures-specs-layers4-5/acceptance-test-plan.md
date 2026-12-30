# Acceptance Test Plan — STORY-E2E-002-4

> **Fase 5: Shift-Left Testing** | **Story:** [story.md](./story.md) | **Epic Test Plan:** [feature-test-plan.md](../../feature-test-plan.md)  
> **Triage Decision:** `HIGH (Score 8)` | **Ref:** PR #1

## Test Cases

| ID | Type | Description / Expected Result | Level |
| --- | --- | --- | --- |
| `TC-002-4-01` | Isolation | Two concurrent UI tests do not leak cookies or `localStorage` | E2E |
| `TC-002-4-02` | Lazy Fixture | API-only test using `{ api }` runs without launching a browser | API |

## Entry / Exit Criteria

- **Entry:** Story criteria defined, SRS/PRD context reviewed, local demo app available.
- **Exit:** All automated checks pass in CI (`typecheck`, `lint`, relevant E2E/API/a11y project) and documentation matches implementation.
