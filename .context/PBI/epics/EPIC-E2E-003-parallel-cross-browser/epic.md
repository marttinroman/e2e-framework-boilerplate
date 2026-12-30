# EPIC-E2E-003: Ejecución paralela y multi-navegador

> **Estado:** `Done` | **Phase:** Phase 3 · Infrastructure | **Priority:** `P0 · Critical`  
> **PR de entrega:** [#1](https://github.com/marttinroman/e2e-framework-boilerplate/pull/1) | **Board:** [GitHub Project #2](https://github.com/users/marttinroman/projects/2)

## Objetivo

Habilitar ejecución paralela (`fullyParallel: true`) y soporte nativo para Chromium, Firefox y WebKit con depuración interactiva en local.

## Stories & Trazabilidad

- **US 3.1 → FR-008:** Ejecución *headless* vía `bun run test:e2e`.
- **US 3.2 → FR-009:** Depuración interactiva con `bun run test:e2e:ui`.
- **US 3.3 → FR-010:** Matriz multi-navegador (`chromium`, `firefox`, `webkit`) en `playwright.config.ts`.

## Acceptance Criteria (Gherkin)

```gherkin
Feature: Parallel cross-browser matrix
  Scenario: Executing CI matrix across 3 engines
    Given fullyParallel is enabled with isolated BrowserContext per test
    When GitHub Actions triggers chromium, firefox, and webkit jobs
    Then all 3 browser jobs complete green without shared state collisions
```
