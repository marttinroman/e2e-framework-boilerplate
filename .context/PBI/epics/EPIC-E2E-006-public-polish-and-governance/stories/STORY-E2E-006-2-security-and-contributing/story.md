# STORY-E2E-006-2: Gobernanza Open Source (`SECURITY.md` y `CONTRIBUTING.md`)

> **Épica:** [EPIC-E2E-006](../../epic.md) | **Area:** Security / Governance | **Priority:** `P1 · High` | **Estado:** `Done`

## User Story

Como mantenedor o contribuyente externo, quiero contar con una política clara de reporte de vulnerabilidades (`SECURITY.md`) y una guía de contribución alineada con la arquitectura KATA (`CONTRIBUTING.md`), para colaborar de forma segura y consistente.

## Acceptance Criteria (Gherkin)

```gherkin
Scenario: Contributor reviews governance docs
  Given SECURITY.md and CONTRIBUTING.md exist at repository root
  When a user opens a PR or reports a security issue
  Then clear instructions, least-privilege controls, and KATA conventions are documented
```
