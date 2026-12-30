# Acceptance Test Plan — STORY-E2E-002-3

> **Fase 5: Shift-Left Testing** | **Story:** [story.md](./story.md) | **Epic Test Plan:** [feature-test-plan.md](../../feature-test-plan.md)  
> **Triage Decision:** `HIGH (Score 8)` | **Ref:** PR #1

## Test Cases

| ID | Type | Description / Expected Result | Level |
| --- | --- | --- | --- |
| `TC-002-3-01` | Happy Path | `loginSuccessfully` shows `Welcome, <email>` in `role="status"` | E2E |
| `TC-002-3-02` | Equivalence Partition | `loginWithInvalidCredentials` shows `role="alert"` for short password / bad email | E2E |
| `TC-002-3-03` | Architecture | ATCs do not invoke other ATCs and reuse shared locators cleanly | Code Review |

## Entry / Exit Criteria

- **Entry:** Story criteria defined, SRS/PRD context reviewed, local demo app available.
- **Exit:** All automated checks pass in CI (`typecheck`, `lint`, relevant E2E/API/a11y project) and documentation matches implementation.
