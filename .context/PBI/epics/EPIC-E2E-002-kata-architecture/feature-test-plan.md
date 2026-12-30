# Feature Test Plan — EPIC-E2E-002 (KATA 5-Layer Architecture)

> **Fase 5: Shift-Left Testing** | **Triage:** `HIGH (Score 8)` — Core framework contract

## Risk Matrix

| Risk | Likelihood | Impact | Mitigation |
| --- | --- | --- | --- |
| Shared state leaks across parallel workers | High | Critical | Fresh `BrowserContext` per test via `TestFixture` |
| Flaky selectors / timing races | Medium | High | Auto-waiting helpers in `UiBase`; zero `waitForTimeout` |
| ATC coupling breaks maintainability | Medium | Medium | Atomic ATCs; locators inline unless reused 2+ times |

## Test Coverage Strategy

- **UI Happy Path:** Valid login ATC verifies `role="status"` banner.
- **UI Negative / Equivalence Partition:** Invalid credentials ATC verifies `role="alert"` feedback.
- **API-only Fixture:** `{ api }` executes `/health` without launching a browser.

## Exit Criteria

- All 3 smoke tests pass in parallel (`fullyParallel: true`) across Chromium, Firefox, and WebKit.
