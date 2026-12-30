# EPIC-E2E-006: Evolución pública, gobernanza y live reporting

> **Estado:** `Done` (al completar este PR) | **Phase:** Phase 4 · Evolution | **Priority:** `P1 · High`  
> **Board:** [GitHub Project #2](https://github.com/users/marttinroman/projects/2)

## Objetivo

Elevar la calidad de presentación pública, gobernanza open source, validación de contratos API y demostración interactiva de reportes Allure para desarrolladores, equipos de QA y líderes técnicos.

## Stories

1. **[STORY-E2E-006-1](./stories/STORY-E2E-006-1-readme-alignment/story.md):** Alinear `README.md` con todos los scripts reales, app demo y enlace al Project #2.
2. **[STORY-E2E-006-2](./stories/STORY-E2E-006-2-security-and-contributing/story.md):** Publicar `SECURITY.md` y `CONTRIBUTING.md`.
3. **[STORY-E2E-006-3](./stories/STORY-E2E-006-3-openapi-contract-test/story.md):** Agregar test de integración validando `/api/health` contra el contrato OpenAPI 3.0.
4. **[STORY-E2E-006-4](./stories/STORY-E2E-006-4-pages-allure-workflow/story.md):** Desplegar Allure Report automáticamente en GitHub Pages (`Source: GitHub Actions`).

## Acceptance Criteria (Gherkin)

```gherkin
Feature: Public open-source polish and live reporting
  Scenario: Evaluating the repository on GitHub
    Given a visitor opens the repository landing page
    When they inspect README.md, SECURITY.md, CONTRIBUTING.md, and Project #2
    Then all scripts match package.json, contract tests pass, and Pages workflow deploys Allure on main
```
