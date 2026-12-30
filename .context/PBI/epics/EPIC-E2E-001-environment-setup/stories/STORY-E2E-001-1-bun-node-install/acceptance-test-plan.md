# Acceptance Test Plan — STORY-E2E-001-1

> **Fase 5: Shift-Left Testing** | **Story:** [story.md](./story.md) | **Epic Test Plan:** [feature-test-plan.md](../../feature-test-plan.md)  
> **Triage Decision:** `MEDIUM (Score 5)` | **Ref:** PR #1

## Test Cases

| ID | Type | Description / Expected Result | Level |
| --- | --- | --- | --- |
| `TC-001-1-01` | Happy Path | Clean install via `bun install --frozen-lockfile` exits 0 without peer dependency conflicts | CI / Local |
| `TC-001-1-02` | Browser Setup | `playwright install chromium` downloads executable into Playwright cache | CI / Local |
| `TC-001-1-03` | Negative | Missing browser binary outputs clear actionable Playwright install command | Local |

## Entry / Exit Criteria

- **Entry:** Story criteria defined, SRS/PRD context reviewed, local demo app available.
- **Exit:** All automated checks pass in CI (`typecheck`, `lint`, relevant E2E/API/a11y project) and documentation matches implementation.
