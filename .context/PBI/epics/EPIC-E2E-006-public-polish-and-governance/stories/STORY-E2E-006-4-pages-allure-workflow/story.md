# STORY-E2E-006-4: Despliegue automático de Allure Report en GitHub Pages

> **Épica:** [EPIC-E2E-006](../../epic.md) | **Area:** Reporting / CI/CD | **Priority:** `P2 · Medium` | **Estado:** `Done`

## User Story

Como evaluador o Engineering Manager, quiero explorar el reporte Allure más reciente directamente en GitHub Pages tras cada merge a `main`, para evaluar la experiencia de reportabilidad sin necesidad de clonar el repositorio.

## Acceptance Criteria (Gherkin)

```gherkin
Scenario: Automated Allure deployment to GitHub Pages
  Given GitHub Pages source is configured as GitHub Actions
  When commits are merged into main or workflow_dispatch is triggered
  Then .github/workflows/pages-allure.yml runs the Chromium suite, builds allure-report, and deploys it with minimal permissions
```
