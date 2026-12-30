# Project Memory

> **Purpose**: Operational context loaded every AI session.
> **Usage**: AI reads this file automatically at session start.
> **Customize**: Replace `[PLACEHOLDER]` values with your project specifics.
> **Note**: This is the **AI-Driven Project Starter** — a template covering DEV + QA + TAE workflows across 14 fases.

---

## Quick Start

```bash
# Run linting and formatting
bun run lint
bun run format

# Update template from upstream
bun run up

# Sync OpenAPI spec
bun run api:sync

# Xray TMS CLI
bun run xray
```

**Start a Dev Session:**

1. Load: `.prompts/us-dev-workflow.md`
2. Follow the 14-fase workflow (Fases 6-9 for dev)
3. Reference `.context/guidelines/DEV/` for coding standards

**Start a QA Session:**

1. Load: `.prompts/us-qa-workflow.md`
2. Follow Fases 10-12 (Exploratory → Documentation → Automation)
3. Reference `.context/guidelines/QA/` for testing standards

**Write a New Test:**

1. Load: `.context/guidelines/TAE/kata-ai-index.md`
2. Use prompt: `.prompts/fase-12-test-automation/e2e/e2e-coding.md` (E2E)
   or `.prompts/fase-12-test-automation/integration/integration-coding.md` (API)
3. Follow KATA patterns

**Generate/Update Project Documentation:**

```bash
# Use this prompt to regenerate README.md and update CLAUDE.md
@.prompts/project-doc-setup.md
```

---

## Project Identity

| Aspect             | Value                                                                   |
| ------------------ | ----------------------------------------------------------------------- |
| **Name**           | E2E Framework Boilerplate                                               |
| **Type**           | Open Source E2E Testing Framework & Boilerplate (MIT)                   |
| **Stack**          | Playwright 1.40+ · TypeScript 5.x (strict) · Bun / Node.js 18+ · Allure |
| **Target Repo**    | `https://github.com/marttinroman/e2e-framework-boilerplate`             |
| **Starter Repo**   | `e2e-framework-boilerplate` (single repo)                               |
| **Test Framework** | Playwright + KATA (5-layer) + Allure + GitHub Actions                   |

**TL;DR Flow:**

```
Clone / PR → TestContext (.env validation) → TestFixture (DI) → Page Objects / ATCs → UiBase / ApiBase → SUT → HTML & Allure Reports
```

---

## Fundamental Rules (Always in Memory)

### TypeScript Patterns

| Pattern        | Rule                                                                      |
| -------------- | ------------------------------------------------------------------------- |
| **Parameters** | Max 2 positional. 3+ → use object parameter                               |
| **Utilities**  | Only agnostic utilities go to `tests/utils/`                              |
| **Locators**   | Inline in ATCs. Extract only if used 2+ times                             |
| **Imports**    | Always use aliases (`@api/`, `@schemas/`, `@utils/`). No relative imports |
| **Types**      | Define interfaces at top of file, after imports                           |
| **Errors**     | Public methods: fail fast. Utilities: silent fail (return null)           |

**DRY - Context Matters:**

- `api/schemas/` = OpenAPI type facades (`@schemas/{domain}.types`)
- `tests/utils/` = Agnostic utilities only (works for API + UI)
- `UiBase` = All Playwright/Page helpers
- `ApiBase` = All HTTP helpers
- `TestContext` = Shared across both (config, faker)

→ **Full details**: `.context/guidelines/TAE/typescript-patterns.md`

### KATA Architecture

```
TestContext (Layer 1) - Config, Faker, utilities
    ↓ extends
ApiBase / UiBase (Layer 2) - HTTP / Playwright helpers
    ↓ extends
YourApi / YourPage (Layer 3) - ATCs live here
    ↓ used by
TestFixture (Layer 4) - Dependency injection
    ↓ used by
Test Files - Orchestrate ATCs
```

**ATC Rules:**

- ATC = Complete test case (mini-flow), NOT single interaction
- ATCs are atomic: don't call other ATCs
- Use Steps module for reusable ATC chains
- Fixed assertions inside ATC, test-level assertions in test file
- Equivalence Partitioning: same output = one parameterized ATC

**Fixture Selection:**
| Test Type | Fixture | Browser? |
|-----------|---------|----------|
| API only | `{ api }` | No (lazy) |
| UI only | `{ ui }` | Yes |
| Hybrid | `{ test }` | Yes |

→ **Full details**: `.context/guidelines/TAE/kata-architecture.md`

### Git Flow

**Branches:**

```
main     ← Production (PRs from staging)
staging  ← Integration (AI commits here)
feature/* ← Task-specific branches
fix/*    ← Bug-fix branches
```

**Commit Prefixes:**
| Prefix | Use |
|--------|-----|
| `feat:` | New functionality |
| `fix:` | Bug correction |
| `test:` | Tests added/modified |
| `docs:` | Documentation only |
| `refactor:` | Code restructuring |
| `chore:` | Maintenance tasks |

**Rules:**

- One commit = one responsibility
- Clear messages (someone should understand without seeing code)
- Push to `main` only after user confirmation
- PRs for ticket work: `feature/TICKET-ID-desc` → staging/main
- NO AI attribution in commit messages

→ **Full details**: `.prompts/git-flow.md`

---

## Context Loading by Task

| Task                    | Load These Files                                                     |
| ----------------------- | -------------------------------------------------------------------- |
| **Develop a Feature**   | `project-dev-guide.md` + `guidelines/DEV/spec-driven-development.md` |
| **Write E2E Test**      | `kata-ai-index.md` + `e2e-testing-patterns.md`                       |
| **Write API Test**      | `kata-ai-index.md` + `api-testing-patterns.md`                       |
| **Write Unit Test**     | `guidelines/DEV/code-standards.md`                                   |
| **Exploratory Testing** | `project-test-guide.md` + `guidelines/QA/exploratory-testing.md`     |
| **Understand System**   | `business-data-map.md` + `PRD/user-journeys.md`                      |
| **Code Review**         | `.prompts/fase-8-code-review/review-pr.md`                           |

**Living Code Examples:**

- API Component: `tests/components/api/` (any `*Api.ts`)
- UI Component: `tests/components/ui/` (any `*Page.ts`)
- Test File: `tests/e2e/` or `tests/integration/`

---

## MCPs Available

| MCP            | When to Use                                |
| -------------- | ------------------------------------------ |
| **Playwright** | E2E testing, UI automation, screenshots    |
| **OpenAPI**    | API endpoint exploration, contract testing |
| **DBHub**      | Database queries, data validation          |
| **Atlassian**  | Jira/Xray test management                  |
| **Context7**   | Official library documentation             |
| **Tavily**     | Web search, troubleshooting                |

**Decision Rule:**

- Context7 for "how to use X" (official docs)
- Tavily for "how to solve X" (community solutions)

---

## CLI Tools

| Script             | Usage                              | Documentation                 |
| ------------------ | ---------------------------------- | ----------------------------- |
| `bun xray`         | TMS sync (import/export/sync)      | `cli/xray/` (self-documented) |
| `bun run api:sync` | Sync OpenAPI spec + generate types | `cli/sync-openapi.ts`         |
| `bun run up`       | Update template from upstream      | `cli/update-template.js`      |
| `bun run lint`     | Lint codebase with ESLint          | `eslint.config.js`            |
| `bun run format`   | Format with Prettier               | `.prettierrc`                 |

**Run `bun <script> --help`** for usage details.

---

## Skills (Claude Code)

> Pre-built skills available in `.claude/skills/`. These are loaded automatically by Claude Code.

| Skill                     | Trigger                  | Description                                                                                                     |
| ------------------------- | ------------------------ | --------------------------------------------------------------------------------------------------------------- |
| **playwright-cli**        | `/playwright-cli`        | Browser automation: screenshots, tracing, video recording, session management, request mocking, test generation |
| **xray-cli**              | `/xray-cli`              | Xray Cloud test management: create tests, manage executions, import results, backup/restore                     |
| **frontend-design**       | `/frontend-design`       | Create distinctive, production-grade frontend interfaces with high design quality                               |
| **next-best-practices**   | `/next-best-practices`   | Next.js best practices: file conventions, RSC boundaries, data patterns, metadata, error handling               |
| **next-cache-components** | `/next-cache-components` | Next.js Cache Components: PPR, use cache directive, cacheLife, cacheTag, updateTag                              |
| **next-upgrade**          | `/next-upgrade`          | Upgrade Next.js to latest version following official migration guides and codemods                              |

**Note:** Skills are committed to the repo so anyone who clones the project gets them out of the box. User-specific settings (`.claude/settings.local.json`) are gitignored.

---

## Test Project Structure

```
tests/
├── components/
│   ├── TestContext.ts        # Layer 1: Config + Faker
│   ├── TestFixture.ts        # Layer 4: Unified fixture
│   ├── api/
│   │   ├── ApiBase.ts        # Layer 2: HTTP client
│   │   └── [YourApi.ts]      # Layer 3: Domain components
│   ├── ui/
│   │   ├── UiBase.ts         # Layer 2: Page base
│   │   └── [YourPage.ts]     # Layer 3: Domain components
│   └── steps/                # Reusable step chains (preconditions)
├── e2e/                      # E2E tests
├── integration/              # API tests
└── data/fixtures/            # Test data JSON
```

---

## Critical Test Priorities

| Priority | Flow                              | Business Impact                                  | Status |
| -------- | --------------------------------- | ------------------------------------------------ | ------ |
| Critical | Valid Login ATC (`smoke.spec.ts`) | Confirms 5-layer KATA UI flow & auto-waiting     | [x]    |
| Critical | Invalid Login Validation ATC      | Confirms equivalence partitioning & alert assert | [x]    |
| High     | API Health Check (`ApiBase`)      | Confirms lazy API-only fixture without browser   | [x]    |
| High     | Multi-browser CI Matrix           | Chromium, Firefox & WebKit green on GitHub PR    | [x]    |

---

## Discovery Progress

| Phase                  | Status | Output Files                                                                                                |
| ---------------------- | ------ | ----------------------------------------------------------------------------------------------------------- |
| Fase 1: Constitution   | Done   | `.context/idea/business-model.md`, `.context/idea/market-context.md`                                        |
| Fase 2: Architecture   | Done   | `.context/PRD/*.md`, `.context/SRS/{functional,non-functional,architecture}-specs.md`, `api-contracts.yaml` |
| Fase 3: Infrastructure | Done   | `playwright.config.ts`, `tests/**`, `.github/workflows/{ci,pages-allure}.yml`, `package.json`, `.env.example` |
| Fase 4: Specification  | Done   | `.context/PBI/epic-tree.md`, `.context/PBI/epics/EPIC-E2E-001..007/` (synced with GitHub Project #2) |
| Fase 5: Shift-Left     | Done   | `.context/PBI/epics/EPIC-E2E-001..007/feature-test-plan.md`                                          |
| Context Generators     | Done   | `.context/business-data-map.md`, `AGENTS.md`                                                                |

---

## Access Configuration

### Configured

- [x] Playwright + Chromium (local) & Chromium/Firefox/WebKit (GitHub Actions)
- [x] Bun runtime & lockfile (`bun.lock`)
- [x] ESLint + Prettier (`bun run lint`, `bun run format:check`)
- [x] Husky pre-commit hooks
- [x] GitHub Actions workflows (`.github/workflows/ci.yml`)
- [x] Allure Report CLI (`bun run report:generate`, `bun run report:open`)

### Pending

- [ ] Target SUT URLs & credentials in local `.env` (defaults to built-in demo app at `127.0.0.1:4173`)
- [ ] TMS credentials (Xray, optional)

---

## Testing Decisions

| Aspect        | Decision                                | Rationale                                                     |
| ------------- | --------------------------------------- | ------------------------------------------------------------- |
| **Priority**  | UI + API smoke baseline                 | Proves both `UiBase` and `ApiBase` layers out of the box      |
| **Browsers**  | Chromium (local), 3-browser matrix (CI) | Fast local feedback + full cross-browser coverage in PRs      |
| **Test Data** | Faker + `.env` defaults                 | Deterministic isolation with zero external service dependency |
| **Isolation** | Each test gets fresh BrowserContext     | Enables `fullyParallel: true` with 0 shared session state     |

---

## Known Issues & Blockers

| Issue                                                   | Severity | Status |
| ------------------------------------------------------- | -------- | ------ |
| `bunx` symlink missing in `~/.bun/bin` on local machine | LOW      | Open (workaround: `bun x ...`) |
| Pre-existing ESLint warning in `cli/update-template.js` | LOW      | Resolved (0 errors, 0 warnings) |

---

## Session Log

### 2026-12-30 - Phases 1–3 Foundation & PR #1

- Generated Phase 1 docs (`.context/idea/business-model.md`, `.context/idea/market-context.md`).
- Generated Phase 2 PRD (5 epics, 16 US) & SRS (16 FR 1:1, NFRs, Mermaid architecture, OpenAPI 3.0 SUT contract template).
- Implemented Phase 3 infrastructure: `playwright.config.ts`, KATA 5-layer `tests/`, built-in demo server, `.env.example`, `.github/workflows/ci.yml`, and `package.json` scripts.
- Opened PR #1 (`feat/e2e-foundation-phases-1-3`), fixed 40 ESLint formatting errors (`b08e23c`), and verified all 4 CI checks green (Typecheck & Lint + Chromium/Firefox/WebKit).
- Generated `allure-report/` and updated `AGENTS.md` and `.context/business-data-map.md`.

---

## Next Actions

1. **Merge PR #1**
   - [ ] Review and merge https://github.com/marttinroman/e2e-framework-boilerplate/pull/1 into `main`.
2. **Optional enhancements**
   - [ ] Align `README.md` with any newly added scripts (`typecheck`, `report:html`, `test:e2e:chromium`).
   - [ ] Add custom SUT Page Objects / API components when targeting an external application.

---

**Last Updated**: 2026-12-30
**Session Count**: 1
