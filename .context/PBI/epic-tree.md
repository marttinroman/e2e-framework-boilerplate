# Epic Tree — E2E Framework Boilerplate (Product Backlog)

> **Fase 4: Specification (`PBI`)** | **Sincronizado con:** [GitHub Project #2 — Public Roadmap & Changelog](https://github.com/users/marttinroman/projects/2)  
> **Fuentes:** [mvp-scope.md](../PRD/mvp-scope.md) · [functional-specs.md](../SRS/functional-specs.md) · [api-contracts.yaml](../SRS/api-contracts.yaml)

---

## Vista Jerárquica

```text
E2E Framework Boilerplate (MVP + Public Evolution)
├── EPIC-E2E-001: Configuración base y entorno de ejecución          [Done]
│   ├── US 1.1 → FR-001: Instalación Bun / Node.js 18+ & Playwright
│   ├── US 1.2 → FR-002: Variables de entorno (.env / fail-fast)
│   └── US 1.3 → FR-003: TypeScript strict, ESLint & Prettier
├── EPIC-E2E-002: Arquitectura KATA de 5 capas                       [Done]
│   ├── US 2.1 → FR-004: TestContext (Layer 1)
│   ├── US 2.2 → FR-005: UiBase & ApiBase (Layer 2)
│   ├── US 2.3 → FR-006: Page Objects / ATCs (Layer 3)
│   └── US 2.4 → FR-007: Test Fixtures & Spec Files (Layers 4–5)
├── EPIC-E2E-003: Ejecución paralela y multi-navegador               [Done]
│   ├── US 3.1 → FR-008: Ejecución headless (test:e2e)
│   ├── US 3.2 → FR-009: Depuración interactiva (--ui)
│   └── US 3.3 → FR-010: Matriz Chromium / Firefox / WebKit
├── EPIC-E2E-004: Reportabilidad y depuración                        [Done]
│   ├── US 4.1 → FR-011: Allure Report (generate / open)
│   ├── US 4.2 → FR-012: Playwright HTML Report nativo
│   └── US 4.3 → FR-013: Traces, screenshots y videos en fallo
├── EPIC-E2E-005: Integración continua (CI/CD) y documentación       [Done]
│   ├── US 5.1 → FR-014: Workflow PR en paralelo (.github/workflows/ci.yml)
│   ├── US 5.2 → FR-015: Publicación de artifacts (14 días)
│   └── US 5.3 → FR-016: Docs base alineadas (AGENTS.md, business-data-map.md)
└── EPIC-E2E-006: Evolución pública, gobernanza y live reporting     [In Progress → Done]
    ├── STORY-E2E-006-1: Alinear README.md con scripts y Project #2
    ├── STORY-E2E-006-2: Gobernanza OSS (SECURITY.md & CONTRIBUTING.md)
    ├── STORY-E2E-006-3: Validación de contrato OpenAPI 3.0 (ApiBase)
    └── STORY-E2E-006-4: Demo Allure Report en GitHub Pages
```

---

## Tabla Maestra Sincronizada con GitHub Project #2

| Epic ID | Título | Phase | Area | Priority | Status | Enlace |
| --- | --- | --- | --- | --- | --- | --- |
| **EPIC-E2E-001** | Configuración base y entorno de ejecución | Phase 3 · Infrastructure | Playwright Core | P0 · Critical | `Done` | [epic.md](./epics/EPIC-E2E-001-environment-setup/epic.md) |
| **EPIC-E2E-002** | Arquitectura KATA de 5 capas | Phase 3 · Infrastructure | Architecture | P0 · Critical | `Done` | [epic.md](./epics/EPIC-E2E-002-kata-architecture/epic.md) |
| **EPIC-E2E-003** | Ejecución paralela y multi-navegador | Phase 3 · Infrastructure | Playwright Core | P0 · Critical | `Done` | [epic.md](./epics/EPIC-E2E-003-parallel-cross-browser/epic.md) |
| **EPIC-E2E-004** | Reportabilidad y depuración | Phase 3 · Infrastructure | Reporting | P1 · High | `Done` | [epic.md](./epics/EPIC-E2E-004-reporting-diagnostics/epic.md) |
| **EPIC-E2E-005** | Integración continua (CI/CD) y documentación | Phase 3 · Infrastructure | CI/CD | P0 · Critical | `Done` | [epic.md](./epics/EPIC-E2E-005-ci-cd-and-docs/epic.md) |
| **EPIC-E2E-006** | Evolución pública, gobernanza y live reporting | Phase 4 · Evolution | Documentation / Security | P1 · High | `Done` | [epic.md](./epics/EPIC-E2E-006-public-polish-and-governance/epic.md) |

---

## Trazabilidad de PRs y Control de Cambios

- **PR #1 (Merged):** `feat: establish phases 1-3 docs, playwright KATA boilerplate, and CI` — 4/4 CI checks green.
- **PR #2 (Merged):** `docs: update AGENTS.md and business-data-map.md for phases 1-3`.
- **Project Board público:** https://github.com/users/marttinroman/projects/2
