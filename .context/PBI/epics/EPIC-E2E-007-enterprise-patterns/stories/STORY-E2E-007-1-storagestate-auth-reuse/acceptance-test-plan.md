# Acceptance Test Plan — STORY-E2E-007-1

> **Fase 5: Shift-Left Testing** | **Story:** [story.md](./story.md) | **Epic Test Plan:** [feature-test-plan.md](../../feature-test-plan.md)  
> **Triage Decision:** `REQUIRE (Authentication)` | **Ref:** Issue #8

## Test Cases

| ID | Type | Description / Expected Result | Level |
| --- | --- | --- | --- |
| `TC-007-1-01` | Happy Path | `auth.setup.ts` creates `.auth/user.json` containing demo session state | E2E Setup |
| `TC-007-1-02` | Reuse | `authenticated.spec.ts` asserts `role="status"` welcome banner directly on load | E2E |
| `TC-007-1-03` | Security | `.auth/` remains excluded in `.gitignore` | Static |

## Entry / Exit Criteria

- **Entry:** Story criteria defined, SRS/PRD context reviewed, local demo app available.
- **Exit:** All automated checks pass in CI (`typecheck`, `lint`, relevant E2E/API/a11y project) and documentation matches implementation.
