# Contributing to E2E Framework Boilerplate

Thank you for your interest in improving this Playwright + TypeScript + KATA boilerplate!

## Getting Started

1. Fork and clone the repository.
2. Install dependencies and Chromium binary:

   ```bash
   bun install
   bunx playwright install chromium
   ```

3. Copy `.env.example` to `.env` if targeting an external System Under Test (by default, the built-in demo server at `http://127.0.0.1:4173` runs automatically).

## Architecture Guidelines (KATA 5-Layer)

Keep responsibilities strictly separated:

- **Layer 1 (`tests/components/TestContext.ts`):** Environment validation, config, and synthetic data (`faker`).
- **Layer 2 (`tests/components/ui/UiBase.ts`, `tests/components/api/ApiBase.ts`):** Reusable Playwright / HTTP helpers with auto-waiting. Avoid fixed sleeps (`waitForTimeout`).
- **Layer 3 (`tests/components/ui/*Page.ts`):** Atomic Test Components (ATCs) representing complete user flows. Keep locators inline (extract only when reused 2+ times). ATCs must not call other ATCs.
- **Layer 4 (`tests/components/TestFixture.ts`):** Typed dependency injection (`{ ctx, ui, api }`) with isolated `BrowserContext` per test.
- **Layer 5 (`tests/e2e/*.spec.ts`, `tests/integration/*.spec.ts`):** High-level E2E and API contract scenarios.

## Code Quality Checks

Run these checks before opening a Pull Request:

```bash
bun run typecheck
bun run lint
bun run format:check
bun run test:e2e:chromium
bun run test:api
```

## Commit & Pull Request Conventions

- Use **Conventional Commits** (`feat:`, `fix:`, `test:`, `docs:`, `refactor:`, `chore:`, `style:`).
- Keep PRs focused on a single responsibility.
- Reference the relevant Epic/Story in `.context/PBI/` or the [Public Roadmap & Changelog](https://github.com/users/marttinroman/projects/2).
- Never commit secrets, `.env` files, `allure-results/`, `allure-report/`, or `playwright-report/`.
