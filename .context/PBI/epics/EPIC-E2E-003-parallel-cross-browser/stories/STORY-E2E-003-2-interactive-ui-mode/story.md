# STORY-E2E-003-2: Interactive debugging via Playwright UI Mode

> **Épica:** [epic.md](../../epic.md) | **Trazabilidad:** US 3.2 → FR-009 | **Priority:** `P1 · High` | **Estado:** `Done` | **Ref:** PR #1

## User Story

As a developer, I want `bun run test:e2e:ui` so that I can inspect locators, DOM snapshots, and network traffic interactively.

## Scope

- **In Scope:** `test:e2e:ui` script in `package.json`
- **Out of Scope:** Custom debugger extension

## Acceptance Criteria (Gherkin)

```gherkin
Scenario: Script launches Playwright UI Mode
  Given dependencies are installed
  When running bun run test:e2e:ui
  Then Playwright opens interactive test explorer without altering CI headless config
```

## Test Plan

- [acceptance-test-plan.md](./acceptance-test-plan.md)
