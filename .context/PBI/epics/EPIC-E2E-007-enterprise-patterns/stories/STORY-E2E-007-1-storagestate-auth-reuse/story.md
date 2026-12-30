# STORY-E2E-007-1: Playwright storageState authentication reuse pattern

> **Épica:** [epic.md](../../epic.md) | **Trazabilidad:** Issue #8 | **Priority:** `P1 · High` | **Estado:** `In Progress` | **Ref:** Issue #8

## User Story

As an SDET, I want `auth.setup.ts` to authenticate once and persist `.auth/user.json` so that `authenticated.spec.ts` reuses session state without repeating login.

## Scope

- **In Scope:** `tests/e2e/auth.setup.ts`; `tests/e2e/authenticated.spec.ts`; `setup` project & `dependencies: ['setup']`; Demo app `localStorage` session key
- **Out of Scope:** OAuth/SSO external provider flows

## Acceptance Criteria (Gherkin)

```gherkin
Scenario: Authenticated spec skips login form
  Given setup project saved .auth/user.json
  When authenticated.spec.ts opens /
  Then Welcome banner appears immediately without filling credentials
```

## Test Plan

- [acceptance-test-plan.md](./acceptance-test-plan.md)
