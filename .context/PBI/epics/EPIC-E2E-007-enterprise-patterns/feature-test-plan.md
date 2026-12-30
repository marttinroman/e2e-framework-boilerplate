# Feature Test Plan — EPIC-E2E-007 (Enterprise Playwright Patterns — `v1.1`)

> **Fase 5: Shift-Left Testing** | **Triage:** `REQUIRE` — Authentication (`storageState`), Accessibility (`WCAG 2.1 AA`), and CI Sharding integrity

## Risk Matrix

| Risk | Likelihood | Impact | Mitigation |
| --- | --- | --- | --- |
| `storageState` file missing or stale across shards | Medium | High | Explicit `dependencies: ['setup']` in `playwright.config.ts` and `.auth/` gitignored |
| Demo app lacks persisted session flag | Low | Medium | Store non-sensitive demo session key in `localStorage` on login |
| Accessibility violations fail silently | Medium | High | Assert 0 `critical`/`serious` violations and attach full Axe JSON scan |
| Shards overwrite each other's reports | High | High | Unique shard artifact names (`blob-report-${project}-${shard}`, `allure-results-${project}-${shard}`) merged in dedicated `merge-reports` job |
| Empty blob directory fails `merge-reports` | Low | Medium | Guard script skips missing shards cleanly and emits summary warnings |

## Test Coverage Strategy

1. **Auth Setup & Reuse:** `auth.setup.ts` runs once and creates `.auth/user.json`; `authenticated.spec.ts` opens `/` directly and verifies active welcome status without submitting credentials again.
2. **Accessibility (WCAG 2.1 A/AA):** `accessibility.spec.ts` scans the login view with `@axe-core/playwright` (`withTags(['wcag2a', 'wcag2aa'])`) and attaches `axe-results.json`.
3. **CI Sharding End-to-End:** Run local simulation (`--shard=1/2` and `--shard=2/2` with `CI=true`) followed by `playwright merge-reports --reporter=html ./blob-report` and `scripts/ci-shard-summary.ts`.
4. **Zero-Warning Static Gate:** `tsc --noEmit` + `eslint .` must return **0 errors and 0 warnings**.

## Exit Criteria

- All 6 sharded E2E jobs + `merge-reports` + `static-checks` pass green in GitHub Actions.
- `$GITHUB_STEP_SUMMARY` displays shard breakdown and pass/fail/flaky metrics.
- Live GitHub Pages Allure Report reflects the unified sharded run.
