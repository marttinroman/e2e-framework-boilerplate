# Acceptance Test Plan — STORY-E2E-006-4

> **Fase 5: Shift-Left Testing** | **Story:** [story.md](./story.md) | **Epic Test Plan:** [feature-test-plan.md](../../feature-test-plan.md)  
> **Triage Decision:** `MEDIUM (Score 5)` | **Ref:** PR #3

## Test Cases

| ID | Type | Description / Expected Result | Level |
| --- | --- | --- | --- |
| `TC-006-4-01` | Live Deploy | `https://marttinroman.github.io/e2e-framework-boilerplate/` returns `HTTP/2 200` | Live Check |
| `TC-006-4-02` | Security | Workflow declares minimal `contents: read`, `pages: write`, `id-token: write` | Static |

## Entry / Exit Criteria

- **Entry:** Story criteria defined, SRS/PRD context reviewed, local demo app available.
- **Exit:** All automated checks pass in CI (`typecheck`, `lint`, relevant E2E/API/a11y project) and documentation matches implementation.
