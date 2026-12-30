# STORY-E2E-001-1: Install dependencies and Playwright browsers with Bun or Node.js 18+

> **Épica:** [epic.md](../../epic.md) | **Trazabilidad:** US 1.1 → FR-001 | **Priority:** `P0 · Critical` | **Estado:** `Done` | **Ref:** PR #1

## User Story

As an SDET, I want to clone the repo and install dependencies with Bun or Node.js 18+ using documented commands so that my environment is ready in under 10 minutes.

## Scope

- **In Scope:** `package.json` & `bun.lock` dependency resolution; Playwright browser binary download (`chromium`, `firefox`, `webkit`)
- **Out of Scope:** Custom Docker dev containers; Global CLI scaffolding package

## Acceptance Criteria (Gherkin)

```gherkin
Scenario: Clean install succeeds
  Given a clean clone with Bun or Node.js 18+
  When running bun install and bunx playwright install chromium
  Then dependencies install with exit code 0 and Chromium launches
```

## Test Plan

- [acceptance-test-plan.md](./acceptance-test-plan.md)
