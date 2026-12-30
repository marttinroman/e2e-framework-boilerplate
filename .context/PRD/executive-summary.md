# Executive Summary — E2E Framework Boilerplate (MVP)

> **Fase 2: PRD** | **Proyecto:** `e2e-framework-boilerplate`  
> **Stack real:** Playwright 1.40+ · TypeScript 5.x (strict) · Bun / Node.js 18+ · Allure Report · GitHub Actions  
> **Fuentes:** [business-model.md](../idea/business-model.md) · [market-context.md](../idea/market-context.md) · [README.md](../../README.md)

---

## 1. Problem Statement

Los equipos de ingeniería que despliegan de forma continua necesitan suites end-to-end (E2E) confiables para detectar regresiones antes de producción. Sin una arquitectura base estandarizada, las suites E2E se degradan rápidamente en pruebas frágiles (*flaky tests*) con falsos positivos, alto acoplamiento entre selectores y lógica de negocio, y ejecuciones lentas en CI/CD.

Cuando el pipeline se vuelve lento o poco confiable, los desarrolladores ignoran o reintentan manualmente los *checks* de CI, lo que genera pérdida de velocidad de entrega, horas invertidas en depuración manual y escapes de bugs críticos a producción.

---

## 2. Solution Overview (MVP)

El MVP entrega un repositorio template *production-ready* listo para clonar y ejecutar en minutos, con:

- **Arquitectura KATA en 5 capas:** `TestContext` (configuración, `.env`, Faker) → `UiBase` (wrappers robustos con *auto-waiting*) → `Page Objects / ATCs` (flujos atómicos de usuario) → `Test Fixtures` (inyección de dependencias aislada) → `Spec Files` (escenarios y aserciones).
- **Motor Playwright + TypeScript 5.x estricto:** compatibilidad con **Bun** y **Node.js 18+**, aliases de importación limpios, ESLint y Prettier integrados.
- **Ejecución paralela multi-navegador:** proyectos configurados para Chromium, Firefox y WebKit con aislamiento por contexto de navegador.
- **Reportabilidad y diagnóstico unificados:** Playwright HTML Report y Allure Report con captura automática de *traces*, capturas de pantalla y videos ante fallos.
- **CI/CD preconfigurado:** workflow `.github/workflows/ci.yml` en GitHub Actions que ejecuta la suite en paralelo por Pull Request y sube artefactos de depuración cuando hay fallos.

---

## 3. Success Metrics (KPIs del MVP)

| Categoría | KPI | Meta MVP |
| --- | --- | --- |
| **Adopción (DX)** | *Time-to-First-Green-Test* siguiendo `README.md` | **< 10 minutos** en ≥ 80% de usuarios nuevos |
| **Calidad** | Tasa de falsos positivos (*flakiness*) en 20 corridas seguidas en CI | **< 2%** (objetivo: 0 fallos por sincronización) |
| **Performance CI** | Reducción de tiempo en CI (paralelo vs. secuencial) | **50%–75%** menos duración |
| **Engagement OSS** | Estrellas / forks en GitHub (primeros 60 días) | **≥ 25** estrellas o forks acumulados |
| **Negocio** | Consultas inbound de consultoría/auditoría/setup (60 días) | **≥ 2** conversaciones calificadas |

---

## 4. Target Users

1. **QA Automation Engineer / SDET (Sofía — Adoptante principal):** lidera la creación de pruebas E2E en startups o scale-ups. Necesita una base arquitectónica tipada y mantenible sin diseñar todo desde cero.
2. **Tech Lead / Frontend-Fullstack Developer (Mateo — Consumidor de CI):** trabaja en equipos ágiles con despliegues frecuentes. Necesita *checks* E2E rápidos, deterministas y fáciles de depurar cuando falla un PR.
3. **Engineering Manager / CTO de pyme tech (Camila — Decisora de adopción/consultoría):** busca reducir regresiones en producción y costos de CI sin pagar licencias recurrentes de plataformas cerradas.
