# Feature Test Plan — EPIC-E2E-005 (CI/CD & Documentation)

> **Fase 5: Shift-Left Testing** | **Triage:** `REQUIRE` — Release gate & least-privilege security

## Test Coverage Strategy

- **CI Gate:** `static-checks` (`typecheck` + `lint`) blocks E2E matrix on failure.
- **Security Controls:** Explicit `permissions: contents: read` on CI; `pages: write` / `id-token: write` scoped strictly to `pages-allure.yml`.
- **Docs Sync:** Every command in `README.md` verified against `package.json`.

## Exit Criteria

- All PR checks green and artifacts uploaded with `if: always()` (14-day retention).
