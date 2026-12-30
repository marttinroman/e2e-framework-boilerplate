# Acceptance Test Plan — STORY-E2E-006-3

> **Fase 5: Shift-Left Testing** | **Story:** [story.md](./story.md) | **Epic Test Plan:** [feature-test-plan.md](../../feature-test-plan.md)  
> **Triage Decision:** `MEDIUM (Score 5)` | **Ref:** PR #3

## Test Cases

| ID | Type | Description / Expected Result | Level |
| --- | --- | --- | --- |
| `TC-006-3-01` | Contract | `/api/health` returns `200`, `application/json`, `success: true`, and valid enum `status` | API |
| `TC-006-3-02` | Portability | Spec uses `process.cwd()` so it runs cleanly under Node.js Playwright runner | API |

## Entry / Exit Criteria

- **Entry:** Story criteria defined, SRS/PRD context reviewed, local demo app available.
- **Exit:** All automated checks pass in CI (`typecheck`, `lint`, relevant E2E/API/a11y project) and documentation matches implementation.
