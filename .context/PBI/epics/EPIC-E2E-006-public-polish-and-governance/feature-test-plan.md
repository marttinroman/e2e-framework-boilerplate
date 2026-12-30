# Feature Test Plan — EPIC-E2E-006 (Public Polish & Governance)

> **Fase 5: Shift-Left Testing** | **Triage:** `SKIP / LIGHTWEIGHT` (Docs + API contract check)

## Test Coverage Strategy

- **API Contract Test (`tests/integration/api-contract.spec.ts`):** Validates HTTP 200, JSON content-type, required keys, and enum values against `.context/SRS/api-contracts.yaml`.
- **Pages Deploy:** Verify `https://marttinroman.github.io/e2e-framework-boilerplate/` returns `HTTP/2 200` after merge to `main`.
- **Governance:** Manual review of `SECURITY.md`, `CONTRIBUTING.md`, PR/Issue templates, and Dependabot YAML.

## Exit Criteria

- API contract spec passes via `bun run test:api` and live Allure Pages returns `200`.
