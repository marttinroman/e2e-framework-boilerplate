# EPIC-E2E-001: Configuración base y entorno de ejecución

> **Estado:** `Done` | **Phase:** Phase 3 · Infrastructure | **Priority:** `P0 · Critical`  
> **PR de entrega:** [#1](https://github.com/marttinroman/e2e-framework-boilerplate/pull/1) | **Board:** [GitHub Project #2](https://github.com/users/marttinroman/projects/2)

## Objetivo

Garantizar una instalación rápida y predecible con Bun o Node.js 18+, validación temprana de variables de entorno y análisis estático estricto desde el primer commit.

## Alcance (In / Out)

- **In Scope:** `package.json`, `bun.lock`, `tsconfig.json` (strict + aliases), ESLint/Prettier, `.env.example` limpio y Playwright 1.40+.
- **Out Scope:** Contenedores Docker de entorno o CLI de scaffolding npm (v2+).

## Stories & Trazabilidad

- **US 1.1 → FR-001:** Instalación de dependencias y navegadores con Bun / Node.js 18+.
- **US 1.2 → FR-002:** Configuración por entorno con `.env` y validación *fail-fast* en `TestContext`.
- **US 1.3 → FR-003:** TypeScript `strict: true`, ESLint y Prettier integrados en CI y pre-commit hooks.

## Acceptance Criteria (Gherkin)

```gherkin
Feature: Zero-to-green local setup
  Scenario: Developer installs and verifies static checks
    Given a clean clone of the repository
    When they run bun install and bun run typecheck
    Then dependencies resolve without conflicts and TypeScript exits with code 0
```
