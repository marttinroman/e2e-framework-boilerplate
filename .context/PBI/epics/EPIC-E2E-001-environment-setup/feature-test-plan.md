# Feature Test Plan — EPIC-E2E-001 (Environment Setup)

> **Fase 5: Shift-Left Testing** | **Triage:** `MEDIUM (Score 5)` — Impacts every developer & CI run

## Risk Matrix

| Risk | Likelihood | Impact | Mitigation |
| --- | --- | --- | --- |
| Missing/invalid `BASE_URL` hangs tests | Medium | High | Fail-fast URL/timeout validation in `TestContext` |
| Bun vs. Node.js runtime mismatch | Medium | Medium | Avoid Bun-only globals in Playwright specs (`process.cwd()`) |
| Secrets accidentally committed | Low | Critical | `.env` and `.auth/` excluded in `.gitignore` |

## Test Coverage Strategy

- **Static checks:** `tsc --noEmit` (`strict: true`) and `eslint .` (`0 errors, 0 warnings`).
- **Smoke verification:** Clean clone install + `test:e2e:chromium` + `test:api` against built-in demo server.
- **Negative case:** Invalid `BASE_URL` fails fast with descriptive message referencing `.env.example`.

## Exit Criteria

- `typecheck` and `lint` exit `0` in local and CI.
- Built-in demo server responds `200` on `/health`.
