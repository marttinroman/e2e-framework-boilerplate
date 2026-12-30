# E2E Framework Boilerplate

> **Modular, Production-Ready End-to-End Testing Engine with Playwright, TypeScript & KATA Architecture.**

[![CI Test Suite](https://github.com/marttinroman/e2e-framework-boilerplate/actions/workflows/ci.yml/badge.svg)](https://github.com/marttinroman/e2e-framework-boilerplate/actions/workflows/ci.yml)
[![Playwright](https://img.shields.io/badge/Playwright-1.40+-45ba4b?logo=playwright&logoColor=white)](https://playwright.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE.md)
[![Public Roadmap](https://img.shields.io/badge/Roadmap-GitHub%20Project%20%232-8957e5?logo=github)](https://github.com/users/marttinroman/projects/2)
[![Live Allure Report](https://img.shields.io/badge/Allure%20Report-GitHub%20Pages-ff9800?logo=githubpages&logoColor=white)](https://marttinroman.github.io/e2e-framework-boilerplate/)

---

## 1. Overview & Business Value

In fast-shipping engineering teams, end-to-end testing suites often degrade into a slow, brittle bottleneck filled with false positives (*flaky tests*). Developers start bypassing CI checks, letting critical regressions reach production.

**The Solution:** This boilerplate provides an enterprise-grade starting architecture for Playwright and TypeScript built around the **5-Layer KATA Architecture**:

- **Zero Flakiness by Design:** Dynamic auto-waiting locators and isolated `BrowserContext` per test.
- **Enterprise CI Sharding & Unified Reports:** `2 shards × 3 browsers` parallel matrix (`blob` reporter) merged into a single Playwright HTML Report, single Allure Report, and a live **GitHub Actions Job Summary dashboard**.
- **Session Reuse, Accessibility & Visual Checks:** `storageState` auth setup (`auth.setup.ts` → `authenticated.spec.ts`), WCAG 2.1 A/AA checks with `@axe-core/playwright`, and Chromium visual regression baselines (`toHaveScreenshot()`).
- **Reusable Steps & Full OpenAPI CRUD:** Composable KATA `AuthSteps` preconditions (`tests/components/steps/`) and browser-free OpenAPI 3.0.3 contract tests covering `/api/health`, `/api/auth/login`, and `/api/items` CRUD.
- **Zero-Config Demo App:** Ships with a self-contained HTTP demo server (`http://127.0.0.1:4173`) so tests pass immediately offline or in CI.
- **Open Source Governance:** MIT licensed with [SECURITY.md](SECURITY.md), [CONTRIBUTING.md](CONTRIBUTING.md), Dependabot, structured PR/Issue templates, and a transparent [Public Roadmap & Changelog](https://github.com/users/marttinroman/projects/2).

---

## 2. Layered Architecture (KATA Pattern)

```text
Layer 1: TestContext    → Config, .env fail-fast validation & Faker utilities
    ↓ extends
Layer 2: UiBase/ApiBase → Auto-wait Playwright Page & lazy HTTP wrappers
    ↓ extends
Layer 3: Page Objects   → Atomic Test Components (ATCs) with inline locators
    ↓ composed by
Steps Module            → Reusable ATC precondition chains (tests/components/steps/)
    ↓ injected into
Layer 4: TestFixture    → Typed DI ({ ctx, ui, api }) with isolated contexts
    ↓ executed by
Layer 5: Spec Files     → High-level E2E & API contract scenarios
```

Full architectural documentation lives in [`.context/`](.context/):
- **Phase 1 (Constitution):** [business-model.md](.context/idea/business-model.md) · [market-context.md](.context/idea/market-context.md)
- **Phase 2 (PRD & SRS):** [mvp-scope.md](.context/PRD/mvp-scope.md) · [functional-specs.md](.context/SRS/functional-specs.md) · [architecture-specs.md](.context/SRS/architecture-specs.md) · [api-contracts.yaml](.context/SRS/api-contracts.yaml)
- **Phase 4 (Product Backlog):** [epic-tree.md](.context/PBI/epic-tree.md)
- **System Map:** [business-data-map.md](.context/business-data-map.md) · [AGENTS.md](AGENTS.md)

> **Note on `README_repo.md`:** Kept intentionally as the original upstream template reference from `ai-driven-project-starter`.

---

## 3. Tech Stack

- **Runner & Automation:** [Playwright](https://playwright.dev/) 1.40+
- **Language:** TypeScript 5.x (`strict: true`)
- **Runtime & Package Manager:** [Bun](https://bun.sh) / Node.js 18+
- **Synthetic Data:** `@faker-js/faker`
- **Reporting:** Allure Report + Playwright HTML Report
- **CI/CD:** GitHub Actions (Linux VM matrix + automated GitHub Pages Allure demo)

---

## 4. Quickstart

### Installation

```bash
# Clone the repository
git clone https://github.com/marttinroman/e2e-framework-boilerplate.git
cd e2e-framework-boilerplate

# Install dependencies (Bun or npm)
bun install

# Install Playwright browsers (Chromium for fast local runs)
bunx playwright install chromium
```

### Environment Configuration (Optional)

```bash
cp .env.example .env
```

Leave `BASE_URL` at its default (`http://127.0.0.1:4173`) to run against the built-in demo server automatically. Point it to any external staging URL to test your own app.

### Available Scripts

| Command | Description |
| --- | --- |
| `bun run test:e2e` | Run all E2E tests across Chromium, Firefox, and WebKit |
| `bun run test:e2e:chromium` | Run E2E smoke suite on Chromium (fast local feedback) |
| `bun run test:e2e:ui` | Launch Playwright interactive UI debugger |
| `bun run test:api` | Run API contract tests (`tests/integration/`) with zero browser launch |
| `bun run typecheck` | Run strict TypeScript check (`tsc --noEmit`) |
| `bun run lint` | Lint codebase with ESLint |
| `bun run format:check` | Verify formatting with Prettier |
| `bun run report:generate` | Build static Allure HTML report into `allure-report/` |
| `bun run report:open` | Serve and open Allure Report locally |
| `bun run report:html` | Open native Playwright HTML Report |

---

## 5. CI/CD, Sharding & Live Reporting

```text
static-checks (typecheck + lint)
  ├──► api-contract (OpenAPI 3.0.3, no browser)
  └──► e2e matrix: [chromium, firefox, webkit] × [shard 1/2, shard 2/2]
             │
             ▼
       merge-reports
         ├── playwright merge-reports → unified-playwright-report (HTML)
         ├── allure generate          → unified-allure-report (Allure)
         └── scripts/ci-shard-summary.ts → GitHub Actions Job Summary Dashboard
```

- **[CI Test Suite](.github/workflows/ci.yml):** Runs on every PR/push to `main` and `staging` with configurable shard count (`workflow_dispatch` input `shards`). All shard outputs are merged into unified HTML & Allure artifacts (14-day retention) plus an executive breakdown in the GitHub Actions Job Summary.
- **[Allure Report on GitHub Pages](.github/workflows/pages-allure.yml):** Runs sharded Chromium + API contract tests on merges to `main`, restores previous `history/*.json` for live **historical trend charts**, writes `executor.json` build links, and publishes to [GitHub Pages](https://marttinroman.github.io/e2e-framework-boilerplate/).

---

## 6. Author & Contact

**Marttin Roman**  
*Senior QA Automation Engineer & SDET*

- **Portfolio:** [marttinroman.github.io](https://marttinroman.github.io)
- **LinkedIn:** [linkedin.com/in/marttinroman](https://linkedin.com/in/marttinroman)
- **Email:** [marttinroman@gmail.com](mailto:marttinroman@gmail.com)

---

## 7. License

Licensed under the [MIT License](LICENSE.md).
