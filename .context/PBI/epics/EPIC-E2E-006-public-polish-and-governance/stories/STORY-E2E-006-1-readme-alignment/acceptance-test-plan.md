# Acceptance Test Plan — STORY-E2E-006-1

> **Fase 5: Shift-Left Testing** | **Story:** [story.md](./story.md) | **Epic Test Plan:** [feature-test-plan.md](../../feature-test-plan.md)  
> **Triage Decision:** `SKIP (Documentation)` | **Ref:** PR #3

## Test Cases

| ID | Type | Description / Expected Result | Level |
| --- | --- | --- | --- |
| `TC-006-1-01` | Script Parity | Every script listed in `README.md` exists in `package.json` | Review |
| `TC-006-1-02` | Links | Project #2 and GitHub Pages badges resolve to live URLs | Manual |

## Entry / Exit Criteria

- **Entry:** Story criteria defined, SRS/PRD context reviewed, local demo app available.
- **Exit:** All automated checks pass in CI (`typecheck`, `lint`, relevant E2E/API/a11y project) and documentation matches implementation.
