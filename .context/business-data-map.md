# Business Data Map: E2E Framework Boilerplate

> **Generated from:** `.context/idea/`, `.context/PRD/`, `.context/SRS/` & implemented Phase 3 code  
> **Last Updated:** 2026-12-30

---

## 1. Executive Summary

### What does this system do?

`e2e-framework-boilerplate` es un repositorio template Open Source (MIT) diseñado para que equipos de ingeniería y QA Automation arranquen pruebas end-to-end (E2E) y de API con **Playwright, TypeScript 5.x (strict) y Bun/Node.js 18+** en menos de 10 minutos.

Implementa la arquitectura **KATA de 5 capas** (`TestContext` → `UiBase`/`ApiBase` → `Page Objects / ATCs` → `Test Fixtures` → `Spec Files`) para evitar *flaky tests*, desacoplar selectores de la lógica de escenarios y ejecutar en paralelo sobre Chromium, Firefox y WebKit en GitHub Actions con reportes HTML y Allure.

### Main Actors

| Actor | Description |
|-------|-------------|
| **QA Automation Engineer / SDET** | Clona el template, configura `.env` y extiende Page Objects/ATCs para flujos de negocio. |
| **Full-Stack / Frontend Developer** | Ejecuta la suite local (`--ui` / *headless*) y revisa *traces* y reportes ante fallos en Pull Requests. |
| **Engineering Manager** | Supervisa calidad en CI/CD y estabilidad de despliegues mediante reportes consolidados (Allure/HTML). |
| **GitHub Actions Runner** | Ejecuta `typecheck`, `lint` y la matriz E2E multi-navegador publicando artefactos de diagnóstico. |

### Value Proposition

- **Para SDETs:** base tipada lista para producción sin diseñar arquitectura desde cero.
- **Para Developers:** feedback rápido y determinista en PRs con *auto-waiting* y *traces* descargables.
- **Para EMs:** reducción de regresiones y paralelización gratuita sin *vendor lock-in*.

---

## 2. Entity Map

```
ENV_CONFIG (.env / CI Secrets)
    │
    ▼
TEST_CONTEXT (Layer 1: validated URLs, timeouts, Faker)
    ├──► UI_BASE (Layer 2: Playwright Page wrappers)
    │        └──► PAGE_OBJECT / ATC (Layer 3: DemoAppPage)
    └──► API_BASE (Layer 2: APIRequestContext wrappers)
             └──► DOMAIN_API / ATC (Layer 3)
                      │
                      ▼
TEST_FIXTURE (Layer 4: { ctx, ui, api } isolated per test)
                      │
                      ▼
SPEC_FILE (Layer 5: smoke.spec.ts)
                      │
                      ▼
TEST_RUN_ARTIFACT (playwright-report, allure-results, allure-report, test-results)
```

### Entities and Their Business Role

| Entity | Business Role | Why It Exists |
|--------|---------------|---------------|
| `ENV_CONFIG` | Parámetros por entorno (`BASE_URL`, `API_BASE_URL`, credenciales) | Evita hardcodear URLs o secretos en código |
| `TestContext` | Capa 1: validación *fail-fast* + Faker | Detiene ejecuciones mal configuradas antes de abrir navegadores |
| `UiBase` / `ApiBase` | Capa 2: helpers con *auto-waiting* / HTTP | Estandariza interacciones robustas y elimina `waitForTimeout` |
| `DemoAppPage` (ATC) | Capa 3: flujos atómicos de usuario | Encapsula locators y aserciones fijas de componente |
| `TestFixture` | Capa 4: inyección de dependencias aislada | Permite paralelismo total sin fuga de cookies ni sesión |
| `Spec File` | Capa 5: escenarios de prueba | Orquesta ATCs y mantiene tests legibles y breves |
| `Test Run Artifacts` | Reportes HTML/Allure, *traces*, screenshots y videos | Acelera el diagnóstico de fallos en CI sin reproducir a ciegas |

---

## 3. Business Flows

### Flow 1: Ejecución E2E local (Quickstart)

```
git clone → bun install → playwright install → bun run test:e2e → html / allure-report
```

**Flow Narrative:**

1. El usuario clona el repositorio e instala dependencias (`bun install`) y navegadores.
2. Copia `.env.example` a `.env` (opcional para correr contra la app demo integrada en `127.0.0.1:4173`).
3. Ejecuta `bun run test:e2e`; `playwright.config.ts` levanta `tests/utils/demoServer.ts` si usa la URL por defecto.
4. `TestFixture` inyecta contextos aislados y ejecuta `tests/e2e/smoke.spec.ts` en paralelo.
5. Playwright emite `playwright-report/` y `allure-results/`; con `bun run report:generate` se construye `allure-report/`.

**Code Involved:**

- `playwright.config.ts` — configuración de proyectos, reporters, retries y `webServer`.
- `tests/components/TestContext.ts` — validación de variables de entorno y Faker.
- `tests/components/ui/UiBase.ts` & `tests/components/api/ApiBase.ts` — helpers base.
- `tests/components/ui/DemoAppPage.ts` — ATCs de ejemplo.
- `tests/components/TestFixture.ts` — fixtures `{ ctx, ui, api }`.
- `tests/e2e/smoke.spec.ts` — suite smoke E2E + API health.

### Flow 2: Validación en Pull Request (GitHub Actions CI)

```
PR push → static-checks (typecheck + lint) → e2e matrix (chromium | firefox | webkit) → upload artifacts
```

**Business Rules:**

- Los checks E2E solo corren si `static-checks` (`typecheck` y `lint`) pasan.
- En CI se habilitan `retries: 2` y `forbidOnly: true` para distinguir blips de red de fallos reales.
- Los artefactos (`playwright-report/`, `allure-results/`, `test-results/`) se suben con `if: always()` y retención de 14 días.

**Code Involved:**

- `.github/workflows/ci.yml` — definición completa del pipeline CI.

---

## 4. State Machines

### Test Execution Lifecycle (per Spec)

```
[Queued] ──► [Context Created] ──► [Running] ──► [Passed]
                                      │
                                      ├──(fail, retry left in CI)──► [Retrying (trace enabled)]
                                      └──(fail, no retries)────────► [Failed + Artifacts Saved]
```

| From | To | Triggering Event | Effects |
|------|----|------------------|---------|
| `Queued` | `Context Created` | Worker toma el test | `TestFixture` crea `BrowserContext` limpio |
| `Running` | `Passed` | Todas las aserciones cumplen | Tear-down automático, sin video/trace pesado |
| `Running` | `Retrying` | Excepción en CI con `retries > 0` | Se habilita `trace: 'on-first-retry'` |
| `Running`/`Retrying` | `Failed` | Fallo definitivo | Guarda screenshot, video y trace en `test-results/` |

---

## 5. Automatic Processes

### CI Workflows

| Workflow | When It Executes | What It Does | Why It Exists |
|----------|------------------|--------------|---------------|
| `.github/workflows/ci.yml` | `push` / `pull_request` (`main`, `staging`) y manual | Ejecuta `typecheck`, `lint` y Playwright en 3 navegadores | Bloquea regresiones antes del *merge* |

### Pre-commit Hooks

| Hook | Tool | What It Does |
|------|------|--------------|
| Husky `pre-commit` | `lint-staged` | Ejecuta `eslint --fix` en JS/TS y `prettier --write` en JSON/MD/YAML |

---

## 6. External Integrations

| Integration | Purpose | Affected Artifacts / Flows |
|-------------|---------|----------------------------|
| **GitHub Actions** | Ejecución distribuida en matriz Linux VM y hosting de artifacts | `.github/workflows/ci.yml`, PR checks |
| **Allure Report CLI** | Generación de reportes HTML ricos desde `allure-results/` | `bun run report:generate`, `bun run report:open` |
| **Faker (`@faker-js/faker`)** | Generación de datos sintéticos aislados por test | `TestContext` |
| **OpenAPI (`api:sync`)** | Sincronización opcional de tipos desde contratos OpenAPI del SUT | `.context/SRS/api-contracts.yaml`, `api/schemas/` |
