# EPIC-E2E-005: Integración continua (CI/CD) y documentación

> **Estado:** `Done` | **Phase:** Phase 3 · Infrastructure | **Priority:** `P0 · Critical`  
> **PRs de entrega:** [#1](https://github.com/marttinroman/e2e-framework-boilerplate/pull/1) · [#2](https://github.com/marttinroman/e2e-framework-boilerplate/pull/2) | **Board:** [GitHub Project #2](https://github.com/users/marttinroman/projects/2)

## Objetivo

Establecer calidad automatizada en cada Pull Request mediante GitHub Actions con permisos mínimos (`contents: read`), artifacts descargables y documentación viva del sistema.

## Stories & Trazabilidad

- **US 5.1 → FR-014:** `.github/workflows/ci.yml` (`static-checks` + matriz E2E de 3 navegadores).
- **US 5.2 → FR-015:** Publicación de `playwright-report/`, `allure-results/` y `test-results/` con `if: always()` (14 días).
- **US 5.3 → FR-016:** Actualización de `AGENTS.md` y `.context/business-data-map.md`.

## Acceptance Criteria (Gherkin)

```gherkin
Feature: Automated PR quality gates
  Scenario: Opening a Pull Request against main
    Given .github/workflows/ci.yml runs on pull_request
    When static checks pass
    Then Chromium, Firefox, and WebKit jobs execute and upload artifacts on completion
```
