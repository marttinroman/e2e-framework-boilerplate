# STORY-E2E-006-3: Validación de contrato OpenAPI 3.0 en `ApiBase`

> **Épica:** [EPIC-E2E-006](../../epic.md) | **Area:** Quality Engineering | **Priority:** `P2 · Medium` | **Estado:** `Done`

## User Story

Como SDET, quiero un ejemplo ejecutable que valide respuestas HTTP del SUT contra el esquema definido en `.context/SRS/api-contracts.yaml` usando el fixture `{ api }` (sin abrir navegador), para demostrar testing de contratos shift-left.

## Acceptance Criteria (Gherkin)

```gherkin
Scenario: API contract test validates /api/health
  Given the OpenAPI 3.0.3 schema defines HealthResponse required fields and enum values
  When tests/integration/api-contract.spec.ts runs via bun run test:api
  Then the response status, content-type, required keys, and enum contract pass without launching a browser
```
