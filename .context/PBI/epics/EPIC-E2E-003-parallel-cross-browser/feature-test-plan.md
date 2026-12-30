# Feature Test Plan — EPIC-E2E-003 (Parallel Cross-Browser)

> **Fase 5: Shift-Left Testing** | **Triage:** `MEDIUM (Score 6)` — Cross-engine compatibility

## Test Coverage Strategy

- **Chromium, Firefox, WebKit:** Same E2E spec suite executed in parallel via GitHub Actions matrix.
- **API Project (`--project=api`):** Executes `tests/integration/*.spec.ts` without browser overhead.
- **Sharding (`EPIC-E2E-007`):** Verified via `--shard=1/2` and `--shard=2/2` with blob report merging.

## Exit Criteria

- 0 flaky failures across all 3 desktop browser engines in CI.
