# Architecture Specifications — E2E Framework Boilerplate (MVP)

> **Fase 2: SRS** | **Fuentes:** [executive-summary.md](../PRD/executive-summary.md) · [functional-specs.md](./functional-specs.md) · [non-functional-specs.md](./non-functional-specs.md)  
> **Nota de diseño:** Este proyecto es un **framework/boilerplate de pruebas E2E** (sin base de datos ni servidor backend propio). El diagrama de entidades modela las **entidades de arquitectura/configuración del runner**, no un esquema SQL.

---

## 1. System Architecture (C4 Level 1–2)

```mermaid
flowchart TB
    Dev["QA Engineer / Developer<br/>(Local or PR Author)"]
    GH["GitHub Actions CI/CD<br/>(Linux VM Matrix)"]
    SUT["System Under Test (SUT)<br/>Web App / HTTP API"]

    subgraph Engine["E2E Framework Boilerplate (Playwright + TS + Bun/Node)"]
        CLI["CLI Runner & Scripts<br/>(package.json / bun run)"]
        L1["Layer 1: TestContext<br/>(Config, .env, Faker)"]
        L2["Layer 2: UiBase / ApiBase<br/>(Auto-wait & HTTP Helpers)"]
        L3["Layer 3: Page Objects / Domain APIs<br/>(Atomic Test Components)"]
        L4["Layer 4: Test Fixtures<br/>(Isolated DI: { ui }, { api }, { test })"]
        L5["Layer 5: Spec Files<br/>(Scenarios & Assertions)"]
        Rep["Reporters & Artifacts<br/>(Allure / HTML / Trace / Video / PNG)"]
    end

    Dev -->|"git clone / bun run test:e2e"| CLI
    Dev -->|"git push / PR"| GH
    GH -->|"runs in parallel"| CLI
    CLI --> L5
    L5 --> L4
    L4 --> L3
    L3 --> L2
    L2 --> L1
    L2 -->|"BrowserContext / HTTP"| SUT
    L5 --> Rep
    Rep -->|"Upload Artifacts"| GH
```

---

## 2. Domain Model / Component Diagram (ERD Conceptual)

```mermaid
erDiagram
    ENV_CONFIG ||--|| TEST_CONTEXT : configures
    TEST_CONTEXT ||--|{ UI_BASE : "extended by"
    TEST_CONTEXT ||--|{ API_BASE : "extended by"
    UI_BASE ||--|{ PAGE_OBJECT : "extended by"
    API_BASE ||--|{ DOMAIN_API : "extended by"
    TEST_FIXTURE }o--|{ PAGE_OBJECT : injects
    TEST_FIXTURE }o--|{ DOMAIN_API : injects
    SPEC_FILE }o--|| TEST_FIXTURE : consumes
    SPEC_FILE ||--|{ TEST_RUN_ARTIFACT : produces

    ENV_CONFIG {
        string baseUrl
        int timeoutMs
        int retries
        string browserProject
    }
    TEST_CONTEXT {
        object config
        object faker
        function envValidator
    }
    UI_BASE {
        Page page
        function autoWaitHelpers
    }
    API_BASE {
        APIRequestContext request
        function httpHelpers
    }
    PAGE_OBJECT {
        string componentName
        function atcFlows
    }
    DOMAIN_API {
        string resourceName
        function apiAtcs
    }
    TEST_FIXTURE {
        string fixtureType "ui | api | test"
        boolean isolatedContext
    }
    SPEC_FILE {
        string title
        string tags
    }
    TEST_RUN_ARTIFACT {
        string htmlReport
        string allureResults
        string traceZip
        string screenshotPng
        string videoWebm
    }
```

---

## 3. Tech Stack Justification

- **Runner & Automation: Playwright 1.40+**
  - ✅ *Auto-waiting* nativo, contextos aislados y soporte multi-navegador (Chromium, Firefox, WebKit).
  - ✅ Paralelización y *trace viewer* integrados sin costos de licencia.
  - ❌ Trade-off: descarga inicial de binarios de navegadores (~300–500 MB).

- **Lenguaje: TypeScript 5.x (`strict: true`)**
  - ✅ Seguridad de tipos en fixtures, ATCs y contratos de datos/API.
  - ✅ Mejor autocompletado y mantenibilidad en equipo o con asistentes de IA.
  - ❌ Trade-off: requiere disciplina de tipado y configuración de aliases.

- **Runtime & Package Manager: Bun (con compatibilidad Node.js 18+)**
  - ✅ Instalación y ejecución de scripts muy rápida (`bun install`, `bun run`).
  - ✅ Soporte nativo de TypeScript para utilidades CLI del repositorio (`cli/`, `scripts/`).
  - ❌ Trade-off: algunos equipos estandarizados en npm requieren mantener compatibilidad con Node.js 18+.

- **Reportabilidad: Playwright HTML Report + Allure Report**
  - ✅ HTML Report funciona cero-configuración; Allure aporta trazabilidad detallada por pasos y métricas ejecutivas.
  - ❌ Trade-off: generar Allure localmente requiere Allure CLI (y Java en algunos entornos).

- **CI/CD: GitHub Actions (Linux VM Matrix)**
  - ✅ Integración nativa con PRs, gratuito para repositorios públicos y publicación sencilla de *artifacts*.
  - ❌ Trade-off: runners efímeros requieren caché o reinstalación de navegadores por workflow.

---

## 4. Data Flow (Flujo de ejecución E2E)

Ejemplo: **Ejecución de un escenario UI en Pull Request**

1. El desarrollador hace `git push` o abre un PR en GitHub.
2. GitHub Actions dispara `.github/workflows/ci.yml` y prepara dependencias + navegadores Playwright.
3. El runner lee `.env`/secrets y ejecuta `bun run test:e2e`.
4. `TestContext` (Capa 1) valida configuración (`BASE_URL`, timeouts) y expone utilidades Faker.
5. `TestFixture` (Capa 4) crea un `BrowserContext` limpio e inyecta los `Page Objects` (Capa 3) requeridos por el `Spec File` (Capa 5).
6. El `Spec File` invoca uno o más ATCs del `Page Object`, que delegan interacciones con *auto-waiting* a `UiBase` (Capa 2).
7. Playwright interactúa con el SUT y evalúa aserciones del ATC y del escenario.
8. Al terminar, el fixture destruye el contexto; si hubo fallo/reintento, Playwright persiste *trace*, screenshot y video en `test-results/`.
9. Los reporters generan `playwright-report/` y `allure-results/`, y GitHub Actions los publica como *artifacts* (`if: always()`).

---

## 5. Security Architecture

```mermaid
flowchart LR
    Local[".env (local, gitignored)"] --> TC["TestContext Validator"]
    Secrets["GitHub Actions Secrets"] --> TC
    TC -->|"Validated Config"| Runner["Playwright Workers"]
    Runner -->|"Isolated BrowserContext per test"| SUT["Target SUT (HTTPS/TLS)"]
    Runner -->|"Artifacts on failure (no secrets logged)"| Artifacts["CI Artifacts (7-14d retention)"]
```

- **Protección de credenciales:** `.env` excluido en `.gitignore`; en CI se inyectan variables únicamente desde GitHub Secrets.
- **Validación temprana:** variables faltantes o mal formadas detienen el runner antes de emitir tráfico.
- **Aislamiento y limpieza:** cada worker/test utiliza un contexto de navegador efímero; las trazas y screenshots deben evitar exponer tokens o PII real usando datos sintéticos (Faker).
- **Permisos mínimos en CI:** el workflow de GitHub Actions opera con permisos mínimos de lectura sobre el repositorio.
