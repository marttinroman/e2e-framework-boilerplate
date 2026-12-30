# MVP Scope — E2E Framework Boilerplate

> **Fase 2: PRD** | **Fuentes:** [executive-summary.md](./executive-summary.md) · [user-personas.md](./user-personas.md) · [business-model.md](../idea/business-model.md)  
> **Nota de trazabilidad:** Cada User Story (`US X.Y`) se mapea 1:1 con un Functional Requirement (`FR-001` a `FR-016`) en [.context/SRS/functional-specs.md](../SRS/functional-specs.md).

---

## 1. In Scope (Must Have — MVP)

### EPIC-E2E-001: Configuración base y entorno de ejecución

- **US 1.1:** Como SDET (Sofía), quiero clonar el repositorio e instalar dependencias con Bun o Node.js 18+ mediante comandos documentados, para iniciar el entorno en menos de 10 minutos.
- **US 1.2:** Como SDET (Sofía), quiero configurar URLs base y credenciales por entorno usando un archivo `.env` basado en `.env.example`, para ejecutar pruebas contra distintos ambientes sin hardcodear secretos.
- **US 1.3:** Como desarrollador (Mateo), quiero que TypeScript en modo estricto, ESLint y Prettier estén preconfigurados, para mantener código consistente y detectar errores antes de ejecutar pruebas.

### EPIC-E2E-002: Arquitectura KATA de 5 capas

- **US 2.1:** Como SDET (Sofía), quiero una clase base `TestContext` (Capa 1) que centralice configuración, variables de entorno y generación de datos sintéticos (Faker), para compartir utilidades agnósticas entre pruebas.
- **US 2.2:** Como SDET (Sofía), quiero una clase base `UiBase` (Capa 2) con wrappers robustos y *auto-waiting* sobre Playwright `Page`, para eliminar esperas estáticas y reducir *flakiness*.
- **US 2.3:** Como desarrollador (Mateo), quiero componentes `Page Objects` de ejemplo (Capa 3) implementando Atomic Test Components (ATCs), para aprender dónde ubicar locators y flujos sin mezclar lógica de test.
- **US 2.4:** Como SDET (Sofía), quiero `Test Fixtures` tipados (Capa 4) que inyecten dependencias con contextos aislados por test hacia los `Spec Files` (Capa 5), para garantizar ejecución paralela independiente.

### EPIC-E2E-003: Ejecución paralela y multi-navegador

- **US 3.1:** Como desarrollador (Mateo), quiero ejecutar toda la suite E2E en modo *headless* con `bun run test:e2e`, para validar cambios localmente de forma rápida.
- **US 3.2:** Como desarrollador (Mateo), quiero depurar pruebas en modo interactivo (`playwright test --ui`), para inspeccionar paso a paso locators, DOM y red.
- **US 3.3:** Como SDET (Sofía), quiero ejecutar pruebas en paralelo por proyecto de navegador (`chromium`, `firefox`, `webkit`), para reducir el tiempo del pipeline en hasta 50%–75% y cubrir compatibilidad cross-browser.

### EPIC-E2E-004: Reportabilidad y depuración

- **US 4.1:** Como SDET (Sofía), quiero generar y abrir un reporte Allure consolidado (`report:generate` y `report:open`), para compartir resultados claros con QA, devs y Engineering Managers (Camila).
- **US 4.2:** Como desarrollador (Mateo), quiero contar con Playwright HTML Report como salida rápida integrada sin dependencias externas, para inspeccionar resultados locales al instante.
- **US 4.3:** Como desarrollador (Mateo), quiero que ante cada fallo se guarden automáticamente *traces*, capturas de pantalla y videos, para diagnosticar la causa raíz sin reproducir el error a ciegas.

### EPIC-E2E-005: Integración continua (GitHub Actions) y documentación

- **US 5.1:** Como Engineering Manager (Camila), quiero un workflow `.github/workflows/ci.yml` que ejecute la suite en paralelo en cada Pull Request, para bloquear regresiones antes de hacer *merge*.
- **US 5.2:** Como desarrollador (Mateo), quiero que el workflow suba automáticamente los reportes y artefactos de fallo (traces, videos, screenshots) como artifacts descargables en GitHub Actions, para depurar fallos de CI en minutos.
- **US 5.3:** Como SDET (Sofía), quiero un `README.md` y documentación arquitectónica alineados 100% con los scripts reales de `package.json`, para lograr *zero-to-green* en el primer intento.

---

## 2. Out of Scope (Nice to Have — v2+)

- Dashboard SaaS propio o servidor backend para almacenar histórico de ejecuciones.
- Generación/auto-reparación automática de locators con IA integrada en runtime.
- Integraciones avanzadas con TMS externos pre-configuradas (Jira/Xray/TestRail más allá del CLI base existente).
- Pruebas nativas móviles (Appium / iOS / Android real devices) o testing de carga/performance (k6).
- CLI interactivo de *scaffolding* tipo `create-e2e-kata` publicado en npm.
- Comparación visual pixel-a-pixel con baseline cloud.

---

## 3. Success Criteria (Definición de MVP listo)

- [ ] **Alineación total repo ↔ docs:** Todos los comandos documentados en `README.md` (`test:e2e`, `report:generate`, `report:open`, lint, format) existen en `package.json` y pasan sin error.
- [ ] **Ejecución base en verde:** Al menos 1 flujo de ejemplo completo (5 capas KATA) corre en Chromium, Firefox y WebKit en paralelo y pasa en local y en `.github/workflows/ci.yml`.
- [ ] **Estabilidad comprobada:** 20 ejecuciones consecutivas en CI con tasa de falsos positivos **< 2%** (0 fallos por sincronización).
- [ ] **Diagnóstico completo:** Ante un fallo forzado, CI publica screenshot, video, *trace* y reporte HTML/Allure descargables.
- [ ] **Adopción inicial (60 días):** ≥ 80% de los primeros 10 usuarios logran correr su primer test en verde en < 10 minutos; ≥ 25 estrellas/forks y ≥ 2 consultas inbound.
