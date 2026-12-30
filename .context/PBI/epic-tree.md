# Epic Tree — E2E Framework Boilerplate (Product Backlog)

> **Fase 4 & 5: Specification & Shift-Left Testing (`PBI`)** | **Sincronizado con:** [GitHub Project #2 — Public Roadmap & Changelog](https://github.com/users/marttinroman/projects/2)  
> **Cobertura completa:** `7/7` épicas (`epic.md` + `feature-test-plan.md`) · `26/26` user stories (`story.md` + `acceptance-test-plan.md`)  
> **Fuentes:** [mvp-scope.md](../PRD/mvp-scope.md) · [functional-specs.md](../SRS/functional-specs.md) · [api-contracts.yaml](../SRS/api-contracts.yaml)

---

## Tabla Maestra de Épicas

| Epic ID | Título | Phase | Area | Priority | Status | Epic | Feature Test Plan (Fase 5) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **EPIC-E2E-001** | Configuración base y entorno de ejecución | Phase 3 · Infrastructure | Playwright Core | P0 · Critical | `Done` | [epic.md](./epics/EPIC-E2E-001-environment-setup/epic.md) | [feature-test-plan.md](./epics/EPIC-E2E-001-environment-setup/feature-test-plan.md) |
| **EPIC-E2E-002** | Arquitectura KATA de 5 capas | Phase 3 · Infrastructure | Architecture | P0 · Critical | `Done` | [epic.md](./epics/EPIC-E2E-002-kata-architecture/epic.md) | [feature-test-plan.md](./epics/EPIC-E2E-002-kata-architecture/feature-test-plan.md) |
| **EPIC-E2E-003** | Ejecución paralela y multi-navegador | Phase 3 · Infrastructure | Playwright Core | P0 · Critical | `Done` | [epic.md](./epics/EPIC-E2E-003-parallel-cross-browser/epic.md) | [feature-test-plan.md](./epics/EPIC-E2E-003-parallel-cross-browser/feature-test-plan.md) |
| **EPIC-E2E-004** | Reportabilidad y depuración | Phase 3 · Infrastructure | Reporting | P1 · High | `Done` | [epic.md](./epics/EPIC-E2E-004-reporting-diagnostics/epic.md) | [feature-test-plan.md](./epics/EPIC-E2E-004-reporting-diagnostics/feature-test-plan.md) |
| **EPIC-E2E-005** | Integración continua (CI/CD) y documentación | Phase 3 · Infrastructure | CI/CD | P0 · Critical | `Done` | [epic.md](./epics/EPIC-E2E-005-ci-cd-and-docs/epic.md) | [feature-test-plan.md](./epics/EPIC-E2E-005-ci-cd-and-docs/feature-test-plan.md) |
| **EPIC-E2E-006** | Evolución pública, gobernanza y live reporting | Phase 4 · Evolution | Documentation / Security | P1 · High | `Done` | [epic.md](./epics/EPIC-E2E-006-public-polish-and-governance/epic.md) | [feature-test-plan.md](./epics/EPIC-E2E-006-public-polish-and-governance/feature-test-plan.md) |
| **EPIC-E2E-007** | Enterprise Playwright Patterns (`v1.1`: Auth, A11y, CI Sharding, Zero-Warning Lint) | Phase 4 · Evolution | CI/CD / QE | P0 · Critical | `In Progress` | [epic.md](./epics/EPIC-E2E-007-enterprise-patterns/epic.md) | [feature-test-plan.md](./epics/EPIC-E2E-007-enterprise-patterns/feature-test-plan.md) |

---

## Trazabilidad de Issues (`v1.0.0` & `v1.1`)

- **Option A (`v1.0.0` & OSS Hygiene):** Issues #4, #5, #6
- **Option B (Phase 5 `Shift-Left Testing`):** Issue #7
- **Option C (`v1.1` / `EPIC-E2E-007`):** Issues #8 (`storageState`), #9 (`@axe-core/playwright`), #10 (`CI sharding`), #11 (`unified reports & Job Summary`), #12 (`ESLint 0 warnings`), #13 (`docs sync`)
- **Project Board público:** https://github.com/users/marttinroman/projects/2
