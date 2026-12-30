# EPIC-E2E-002: Arquitectura KATA de 5 capas

> **Estado:** `Done` | **Phase:** Phase 3 · Infrastructure | **Priority:** `P0 · Critical`  
> **PR de entrega:** [#1](https://github.com/marttinroman/e2e-framework-boilerplate/pull/1) | **Board:** [GitHub Project #2](https://github.com/users/marttinroman/projects/2)

## Objetivo

Proveer una implementación de referencia del patrón **KATA** desacoplando configuración, wrappers Playwright/HTTP, Atomic Test Components (ATCs), fixtures aislados y escenarios de prueba.

## Stories & Trazabilidad

- **US 2.1 → FR-004:** `tests/components/TestContext.ts` (Layer 1: config + Faker).
- **US 2.2 → FR-005:** `tests/components/ui/UiBase.ts` & `tests/components/api/ApiBase.ts` (Layer 2).
- **US 2.3 → FR-006:** `tests/components/ui/DemoAppPage.ts` (Layer 3: ATCs atómicos).
- **US 2.4 → FR-007:** `tests/components/TestFixture.ts` → `tests/e2e/smoke.spec.ts` (Layers 4–5).

## Acceptance Criteria (Gherkin)

```gherkin
Feature: Isolated KATA execution
  Scenario: Running smoke suite against built-in demo app
    Given TestFixture provides isolated ui, api, and ctx fixtures
    When smoke.spec.ts executes UI and API health tests
    Then every test passes with independent browser contexts and zero fixed sleeps
```
