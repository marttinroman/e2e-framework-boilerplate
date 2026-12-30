# Acceptance Test Plan — STORY-E2E-004-1

> **Fase 5: Shift-Left Testing** | **Story:** [story.md](./story.md) | **Epic Test Plan:** [feature-test-plan.md](../../feature-test-plan.md)  
> **Triage Decision:** `MEDIUM (Score 4)` | **Ref:** PR #1

## Test Cases

| ID | Type | Description / Expected Result | Level |
| --- | --- | --- | --- |
| `TC-004-1-01` | Happy Path | `allure generate allure-results --clean -o allure-report` exits 0 | Local / CI |
| `TC-004-1-02` | Hygiene | `allure-results/` and `allure-report/` do not show in `git status` | Static |

## Entry / Exit Criteria

- **Entry:** Story criteria defined, SRS/PRD context reviewed, local demo app available.
- **Exit:** All automated checks pass in CI (`typecheck`, `lint`, relevant E2E/API/a11y project) and documentation matches implementation.
