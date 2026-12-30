# STORY-E2E-006-1: Alinear README.md con scripts reales y GitHub Project #2

> **Épica:** [EPIC-E2E-006](../../epic.md) | **Area:** Documentation | **Priority:** `P1 · High` | **Estado:** `Done`

## User Story

Como desarrollador o QA Lead evaluando el repositorio, quiero que `README.md` refleje todos los scripts reales de `package.json`, el servidor demo local, la compatibilidad Bun/Node.js y enlaces al **Public Roadmap (Project #2)** y al **Live Allure Report**, para llegar a verde en menos de 10 minutos sin fricción.

## Acceptance Criteria (Gherkin)

```gherkin
Scenario: Visitor follows README quickstart
  Given README.md is rendered on GitHub
  When they inspect scripts, demo server details, and roadmap badges
  Then every listed script exists in package.json and links point to live repository resources
```
