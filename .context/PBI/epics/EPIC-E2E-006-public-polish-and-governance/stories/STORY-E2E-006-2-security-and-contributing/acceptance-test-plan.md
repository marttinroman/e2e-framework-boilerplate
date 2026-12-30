# Acceptance Test Plan — STORY-E2E-006-2

> **Fase 5: Shift-Left Testing** | **Story:** [story.md](./story.md) | **Epic Test Plan:** [feature-test-plan.md](../../feature-test-plan.md)  
> **Triage Decision:** `REQUIRE (Security Policy)` | **Ref:** PR #3

## Test Cases

| ID | Type | Description / Expected Result | Level |
| --- | --- | --- | --- |
| `TC-006-2-01` | Security Policy | `SECURITY.md` documents responsible disclosure, SLA, and baseline controls | Review |
| `TC-006-2-02` | Contributor Guide | `CONTRIBUTING.md` documents KATA 5 layers and Conventional Commits | Review |

## Entry / Exit Criteria

- **Entry:** Story criteria defined, SRS/PRD context reviewed, local demo app available.
- **Exit:** All automated checks pass in CI (`typecheck`, `lint`, relevant E2E/API/a11y project) and documentation matches implementation.
