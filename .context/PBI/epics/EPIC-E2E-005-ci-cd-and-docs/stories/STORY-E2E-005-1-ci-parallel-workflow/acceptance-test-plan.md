# Acceptance Test Plan — STORY-E2E-005-1

> **Fase 5: Shift-Left Testing** | **Story:** [story.md](./story.md) | **Epic Test Plan:** [feature-test-plan.md](../../feature-test-plan.md)  
> **Triage Decision:** `REQUIRE (CI Gate / Security)` | **Ref:** PR #1

## Test Cases

| ID | Type | Description / Expected Result | Level |
| --- | --- | --- | --- |
| `TC-005-1-01` | Negative Gate | Verified on PR #1 initial run: ESLint errors blocked E2E matrix cleanly | CI |
| `TC-005-1-02` | Happy Path | Verified on PR #1 (`b08e23c`) and PR #3: 4/4 CI checks green | CI |
| `TC-005-1-03` | Security | Workflow declares explicit `permissions: contents: read` | Static |

## Entry / Exit Criteria

- **Entry:** Story criteria defined, SRS/PRD context reviewed, local demo app available.
- **Exit:** All automated checks pass in CI (`typecheck`, `lint`, relevant E2E/API/a11y project) and documentation matches implementation.
