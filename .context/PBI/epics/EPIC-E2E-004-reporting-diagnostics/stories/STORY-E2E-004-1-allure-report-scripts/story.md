# STORY-E2E-004-1: Generate and open Allure Report via CLI scripts

> **Épica:** [epic.md](../../epic.md) | **Trazabilidad:** US 4.1 → FR-011 | **Priority:** `P1 · High` | **Estado:** `Done` | **Ref:** PR #1

## User Story

As an SDET, I want `report:generate` and `report:open` scripts so that I can share rich Allure test reports with QA and Engineering Managers.

## Scope

- **In Scope:** `allure-playwright` reporter; `allure-commandline` scripts; `.gitignore` entries
- **Out of Scope:** Allure TestOps paid SaaS sync

## Acceptance Criteria (Gherkin)

```gherkin
Scenario: Allure static report generated cleanly
  Given allure-results contains JSON result files
  When running bun run report:generate
  Then allure-report/index.html is created and gitignored
```

## Test Plan

- [acceptance-test-plan.md](./acceptance-test-plan.md)
