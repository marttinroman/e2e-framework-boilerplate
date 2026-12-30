# Acceptance Test Plan — STORY-E2E-003-1

> **Fase 5: Shift-Left Testing** | **Story:** [story.md](./story.md) | **Epic Test Plan:** [feature-test-plan.md](../../feature-test-plan.md)  
> **Triage Decision:** `MEDIUM (Score 5)` | **Ref:** PR #1

## Test Cases

| ID | Type | Description / Expected Result | Level |
| --- | --- | --- | --- |
| `TC-003-1-01` | Happy Path | `bun run test:e2e:chromium` exits 0 with all smoke specs passing | E2E |
| `TC-003-1-02` | WebServer | Demo server responds `200 OK` on `/health` before tests begin | E2E |

## Entry / Exit Criteria

- **Entry:** Story criteria defined, SRS/PRD context reviewed, local demo app available.
- **Exit:** All automated checks pass in CI (`typecheck`, `lint`, relevant E2E/API/a11y project) and documentation matches implementation.
