# Acceptance Test Plan — STORY-E2E-003-2

> **Fase 5: Shift-Left Testing** | **Story:** [story.md](./story.md) | **Epic Test Plan:** [feature-test-plan.md](../../feature-test-plan.md)  
> **Triage Decision:** `SKIP (Built-in Playwright UX)` | **Ref:** PR #1

## Test Cases

| ID | Type | Description / Expected Result | Level |
| --- | --- | --- | --- |
| `TC-003-2-01` | Manual | Script exists in `package.json` and launches Playwright UI locally | Manual |

## Entry / Exit Criteria

- **Entry:** Story criteria defined, SRS/PRD context reviewed, local demo app available.
- **Exit:** All automated checks pass in CI (`typecheck`, `lint`, relevant E2E/API/a11y project) and documentation matches implementation.
