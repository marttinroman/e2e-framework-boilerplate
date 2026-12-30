# EPIC-E2E-004: Reportabilidad y depuración

> **Estado:** `Done` | **Phase:** Phase 3 · Infrastructure | **Priority:** `P1 · High`  
> **PR de entrega:** [#1](https://github.com/marttinroman/e2e-framework-boilerplate/pull/1) | **Board:** [GitHub Project #2](https://github.com/users/marttinroman/projects/2)

## Objetivo

Entregar visibilidad ejecutiva y técnica mediante reporte HTML nativo, Allure Report y captura automática de evidencia solo ante fallos o reintentos.

## Stories & Trazabilidad

- **US 4.1 → FR-011:** Scripts `report:generate` y `report:open` con Allure CLI.
- **US 4.2 → FR-012:** Playwright HTML Report nativo (`report:html`, `open: 'never'` en CI).
- **US 4.3 → FR-013:** `trace: 'on-first-retry'`, `screenshot: 'only-on-failure'`, `video: 'retain-on-failure'`.

## Acceptance Criteria (Gherkin)

```gherkin
Feature: Dual reporting and bounded artifacts
  Scenario: Generating Allure report after a test run
    Given allure-results contains Playwright test output
    When report:generate runs
    Then allure-report is produced cleanly without tracking generated files in git
```
