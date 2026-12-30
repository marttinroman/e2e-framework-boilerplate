# Acceptance Test Plan — STORY-E2E-001-3

> **Fase 5: Shift-Left Testing** | **Story:** [story.md](./story.md) | **Epic Test Plan:** [feature-test-plan.md](../../feature-test-plan.md)  
> **Triage Decision:** `SKIP / STATIC GATE` | **Ref:** PR #1

## Test Cases

| ID | Type | Description / Expected Result | Level |
| --- | --- | --- | --- |
| `TC-001-3-01` | Static Gate | `tsc --noEmit` exits 0 with strict mode and path aliases | CI |
| `TC-001-3-02` | Static Gate | `eslint .` exits 0 with 0 errors | CI |
| `TC-001-3-03` | Negative | Untyped fixture property access fails `typecheck` immediately | CI |

## Entry / Exit Criteria

- **Entry:** Story criteria defined, SRS/PRD context reviewed, local demo app available.
- **Exit:** All automated checks pass in CI (`typecheck`, `lint`, relevant E2E/API/a11y project) and documentation matches implementation.
