# Acceptance Test Plan — STORY-E2E-001-2

> **Fase 5: Shift-Left Testing** | **Story:** [story.md](./story.md) | **Epic Test Plan:** [feature-test-plan.md](../../feature-test-plan.md)  
> **Triage Decision:** `REQUIRE (Security / Config)` | **Ref:** PR #1

## Test Cases

| ID | Type | Description / Expected Result | Level |
| --- | --- | --- | --- |
| `TC-001-2-01` | Happy Path | Default config loads `http://127.0.0.1:4173` when `.env` is absent | Unit / E2E |
| `TC-001-2-02` | Negative | Invalid protocol (e.g. `ftp://example.com`) throws descriptive error immediately | Unit |
| `TC-001-2-03` | Negative | Non-positive `DEFAULT_TIMEOUT_MS` fails fast before test execution | Unit |
| `TC-001-2-04` | Security | `.env` and `.auth/` are excluded by `.gitignore` | Static Check |

## Entry / Exit Criteria

- **Entry:** Story criteria defined, SRS/PRD context reviewed, local demo app available.
- **Exit:** All automated checks pass in CI (`typecheck`, `lint`, relevant E2E/API/a11y project) and documentation matches implementation.
