# Acceptance Test Plan — STORY-E2E-007-2

> **Fase 5: Shift-Left Testing** | **Story:** [story.md](./story.md) | **Epic Test Plan:** [feature-test-plan.md](../../feature-test-plan.md)  
> **Triage Decision:** `HIGH (Score 7 — Accessibility)` | **Ref:** Issue #9

## Test Cases

| ID | Type | Description / Expected Result | Level |
| --- | --- | --- | --- |
| `TC-007-2-01` | WCAG AA | Zero `critical` or `serious` violations on demo login page | E2E A11y |
| `TC-007-2-02` | Evidence | `axe-results.json` attached to Playwright/Allure test report | E2E A11y |
| `TC-007-2-03` | Contrast | Demo app buttons/alerts/status text meet WCAG contrast ratio | E2E A11y |

## Entry / Exit Criteria

- **Entry:** Story criteria defined, SRS/PRD context reviewed, local demo app available.
- **Exit:** All automated checks pass in CI (`typecheck`, `lint`, relevant E2E/API/a11y project) and documentation matches implementation.
