# STORY-E2E-003-1: Execute full E2E suite in headless mode via test:e2e

> **Épica:** [epic.md](../../epic.md) | **Trazabilidad:** US 3.1 → FR-008 | **Priority:** `P0 · Critical` | **Estado:** `Done` | **Ref:** PR #1

## User Story

As a developer, I want to run `bun run test:e2e` in headless mode so that I get fast deterministic feedback locally.

## Scope

- **In Scope:** `test:e2e` & `test:e2e:chromium` scripts; Built-in `webServer` demo app
- **Out of Scope:** Remote Selenium Grid integration

## Acceptance Criteria (Gherkin)

```gherkin
Scenario: Headless smoke suite passes
  Given Chromium is installed
  When running bun run test:e2e:chromium
  Then Playwright starts demoServer, runs all specs, and exits 0
```

## Test Plan

- [acceptance-test-plan.md](./acceptance-test-plan.md)
