# User Personas — E2E Framework Boilerplate (MVP)

> **Fase 2: PRD** | **Fuentes:** [executive-summary.md](./executive-summary.md) · [business-model.md](../idea/business-model.md)

---

## Persona 1: Sofía Méndez — Senior QA Automation Engineer / SDET

- **Descripción de foto (para generación IA):** Mujer de 31 años, latinoamericana, usando gafas discretas y hoodie oscuro en un escritorio minimalista con dos monitores mostrando código TypeScript y reportes de pruebas en verde, luz natural suave, estilo fotografía editorial realista.
- **Demographics:**
  - **Edad:** 31 años
  - **Ocupación:** Senior QA Automation Engineer / SDET en scale-up SaaS B2B (25 devs)
  - **Ubicación:** Santiago, Chile (trabajo remoto)
  - **Nivel educativo:** Ingeniería en Informática / Computación
- **Goals:**
  - Levantar una suite E2E confiable con Playwright en menos de una semana.
  - Establecer una arquitectura estandarizada (KATA / POM) que todo el equipo pueda seguir en PRs.
  - Reducir el tiempo de diagnóstico de fallos usando Allure Report, *traces* y screenshots automáticos.
  - Evitar deuda técnica al escalar de 10 a 200+ escenarios automatizados.
- **Pain Points:**
  - Los *starters* oficiales (`playwright init`) carecen de arquitectura, DI con fixtures y estándares de equipo.
  - Los boilerplates comunitarios en GitHub suelen estar desactualizados o mezclan selectores con aserciones.
  - Pierde horas semanales investigando *flaky tests* causados por esperas estáticas o estado compartido.
- **Tech Savviness:** **Early Adopter** — macOS, VS Code/Cursor, Bun, Playwright, GitHub Actions, Allure, Git.
- **Quote representativa:**
  > "No quiero pasar dos semanas armando la infraestructura del framework antes de escribir el primer test real de negocio."

---

## Persona 2: Mateo Paredes — Full-Stack Developer

- **Descripción de foto (para generación IA):** Hombre de 27 años, aspecto casual con camiseta gris y auriculares alrededor del cuello, trabajando desde un café luminoso en su laptop con terminal abierta y GitHub PR en pantalla, fotografía natural.
- **Demographics:**
  - **Edad:** 27 años
  - **Ocupación:** Full-Stack Developer (React / TypeScript / Node.js) en startup fintech (12 devs)
  - **Ubicación:** Medellín, Colombia (híbrido)
  - **Nivel educativo:** Licenciatura en Desarrollo de Software
- **Goals:**
  - Agregar o actualizar pruebas E2E para sus propias features sin ser especialista en QA.
  - Recibir *feedback* rápido en sus Pull Requests (< 5–10 min en CI).
  - Reproducir fallos localmente con modo interactivo (`--ui`) o abriendo un *trace* de Playwright.
- **Pain Points:**
  - Cuando un test E2E falla aleatoriamente en CI, pierde confianza y termina pidiendo un *re-run* o ignorando el check.
  - Le frustra la documentación extensa o inconsistente que no coincide con los scripts reales de `package.json`.
  - No sabe dónde colocar un nuevo locator o helper sin romper convenciones del repositorio.
- **Tech Savviness:** **Mainstream** — Linux/macOS, VS Code, Node.js/Bun, TypeScript, GitHub Actions, Docker.
- **Quote representativa:**
  > "Si el pipeline E2E tarda 20 minutos y falla por falsos positivos, mi equipo va a terminar saltándose los tests."

---

## Persona 3: Camila Navarro — Engineering Manager

- **Descripción de foto (para generación IA):** Mujer de 39 años, vestimenta smart-casual, en sala de reuniones moderna con pizarra de vidrio y laptop abierta mostrando métricas de CI/CD, expresión enfocada y cercana, fotografía corporativa moderna.
- **Demographics:**
  - **Edad:** 39 años
  - **Ocupación:** Engineering Manager en empresa de producto digital (40 personas en tecnología)
  - **Ubicación:** Madrid, España (remoto/híbrido)
  - **Nivel educativo:** Máster en Ingeniería de Software
- **Goals:**
  - Reducir regresiones críticas en producción y mejorar la confianza en despliegues diarios.
  - Controlar el presupuesto de tooling evitando *paywalls* de paralelización o reportes SaaS.
  - Identificar un estándar Open Source auditado (o un experto que acompañe el *onboarding* del equipo).
- **Pain Points:**
  - Costos crecientes de licencias de testing cloud cuando el equipo aumenta el volumen de PRs.
  - Dependencia de un solo especialista para mantener pruebas heredadas frágiles.
  - Falta de visibilidad clara (reportes ejecutivos) sobre qué flujos fallaron y por qué.
- **Tech Savviness:** **Mainstream** — macOS, GitHub, Jira/Linear, Slack, dashboards de métricas CI/CD.
- **Quote representativa:**
  > "Necesito que los despliegues sean predecibles y que las pruebas aporten visibilidad real sin disparar la factura mensual."
