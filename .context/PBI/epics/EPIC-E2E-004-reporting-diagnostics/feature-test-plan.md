# Feature Test Plan — EPIC-E2E-004 (Reporting & Diagnostics)

> **Fase 5: Shift-Left Testing** | **Triage:** `MEDIUM (Score 5)` — Failure diagnosability

## Test Coverage Strategy

- **HTML Report:** Generated automatically with `open: 'never'` in CI.
- **Allure Report:** Built from `allure-results/` with `report:generate` and deployed on `main` to GitHub Pages.
- **Bounded Failure Artifacts:** `trace: 'on-first-retry'`, `screenshot: 'only-on-failure'`, `video: 'retain-on-failure'`.

## Exit Criteria

- `allure-report/index.html` and `playwright-report/` render cleanly and remain gitignored.
