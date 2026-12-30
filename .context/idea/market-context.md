# Market Context — E2E Framework Boilerplate (MVP)

> **Fase 1: Constitution** | **Vertical:** Developer Tools / QA Automation  
> **Basado en:** [business-model.md](./business-model.md)  
> **Nota de fuentes:** Los rangos de mercado (TAM/SAM/SOM) y tasas de crecimiento son estimaciones de referencia de la industria y deben tratarse como **aproximaciones especulativas** para dimensionar el MVP.

---

## 1. Competitive Landscape (Top 3 competidores/alternativas directas)

| Competidor / Alternativa | Fortalezas principales | Debilidades / Gaps que podemos explotar |
| --- | --- | --- |
| **1. `playwright init` / Template oficial de Playwright** | • Cero configuración inicial y soporte oficial de Microsoft.<br>• Actualizaciones garantizadas con cada versión de Playwright.<br>• Ideal para pruebas exploratorias o POCs rápidos. | • Es mínimo: no define arquitectura escalable (capas, separación de contexto, ATCs ni DI con fixtures).<br>• Sin estándar para datos sintéticos (Faker), reportes Allure ni linting/formato estricto.<br>• Cada equipo termina improvisando su propia estructura y acumulando deuda técnica. |
| **2. Cypress (Ecosistema OSS + Cypress Cloud)** | • Gran adopción histórica y DX amigable con *time-travel debugger*.<br>• Comunidad madura y abundantes ejemplos/boilerplates.<br>• Integración sencilla con proyectos frontend JavaScript. | • Paralelización avanzada, analítica y funcionalidades clave empuja hacia planes de pago (**Cypress Cloud**).<br>• Limitaciones históricas en escenarios multi-tab, multi-origin y soporte cross-browser frente a Playwright.<br>• Costos recurrentes crecientes cuando aumenta el volumen de ejecuciones en CI. |
| **3. Boilerplates comunitarios de Playwright + POM (y frameworks pesados como WebdriverIO / Serenity)** | • **Boilerplates OSS:** suelen incluir POM básico y GitHub Actions.<br>• **WDIO / Serenity:** muy completos para empresas con múltiples integraciones. | • Muchos boilerplates en GitHub quedan desactualizados, mezclan selectores con assertions o usan patrones rígidos difíciles de mantener.<br>• Frameworks más pesados agregan curva de aprendizaje alta, configuración extensa y menor agilidad para equipos pequeños/medianos. |

### Nuestra diferenciación clave

- **Arquitectura KATA en 5 capas lista para producción:** no es solo un *starter* vacío ni un framework sobre-ingenierizado; entrega separación clara (`TestContext` → `UiBase` → `Page Objects/ATCs` → `Test Fixtures` → `Spec Files`) desde el día 1.
- **Stack moderno, rápido y 100% Open Source (MIT):** Playwright 1.40+ + TypeScript 5.x (strict) + Bun/Node.js 18+ + Allure/HTML Report + GitHub Actions, **sin paywalls** para ejecución paralela multi-navegador.
- **Enfoque anti-*flakiness* verificable:** *auto-waiting*, aislamiento por contexto de navegador y artefactos de diagnóstico automáticos (traces, videos, screenshots) al fallar en CI.

---

## 2. Market Opportunity

### Tamaño de mercado (estimación direccional — especulativa)

- **TAM (Global Automation Testing Market):** ~$25B–$35B USD anuales (estimación general del sector de pruebas automatizadas, con crecimiento proyectado de doble dígito anual).
- **SAM (Web E2E Test Automation & Tooling basado en JS/TS):** ~$1.5B–$3B USD anuales en herramientas, infraestructura CI y servicios especializados de QA Automation sobre ecosistemas web modernos.
- **SOM (MVP — nicho Open Source + consultoría boutique):**
  - *Adopción OSS (60–180 días):* 25–150 estrellas/forks en GitHub y 5–30 equipos evaluando o adoptando el template.
  - *Monetización directa (primeros 12 meses):* 2–6 contratos/proyectos de setup, auditoría de *flakiness* o capacitación técnica.

### Tendencias de crecimiento

- Migración sostenida de suites heredadas (Selenium y parcialmente Cypress) hacia **Playwright** por velocidad, paralelización gratuita y soporte nativo multi-browser.
- Mayor presión por **ciclos de despliegue diarios (CI/CD)** que obliga a reducir tiempos de pipeline y falsos positivos.
- Demanda creciente de QA Automation Engineers / SDETs que dominen **TypeScript estricto** y patrones mantenibles.

### Barreras de entrada

- **Bajas para crear un boilerplate básico:** cualquiera puede publicar un repo con Playwright en GitHub, por lo que la diferenciación real está en la **calidad arquitectónica, documentación, mantenimiento activo y pruebas reales en CI**.
- **Fricción de migración en equipos existentes:** equipos con cientos de tests en Selenium/Cypress solo migran si perciben reducción clara de *flakiness* y tiempo de ejecución.
- **Competencia por atención:** hay saturación de templates; ganar tracción requiere casos demostrables (métricas, reportes Allure, guía *zero-to-green* en < 10 min) y presencia constante en comunidad.

---

## 3. Trends & Insights

1. **Tecnológica — Convergencia entre TypeScript estricto, runtimes rápidos (Bun) y agentes de IA:**  
   Los equipos priorizan *feedback loops* cortos y repositorios predecibles donde tanto humanos como asistentes de IA puedan generar y mantener tests sin romper contratos. Una arquitectura estricta y bien tipada (como KATA) reduce errores y facilita la automatización asistida por IA.

2. **De mercado — Optimización de costos de CI/CD y rechazo al *vendor lock-in*:**  
   Las startups y scale-ups buscan evitar licencias costosas para paralelizar pruebas o almacenar reportes. El stack Playwright + GitHub Actions + Allure (self-hosted/artefactos) responde directamente a la presión de reducir gasto SaaS manteniendo calidad enterprise.

3. **De comportamiento de usuario — *Zero-to-green* inmediato o abandono:**  
   Los devs y QA Leads evalúan un boilerplate en los primeros **5–10 minutos**. Si la instalación falla, el `README.md` está desactualizado respecto a `package.json` o el CI no pasa en verde, abandonan el repositorio sin abrir un issue.

---

**Siguiente paso sugerido:** Revisar `business-model.md` y `market-context.md` para cerrar la Fase 1 y avanzar a Fase 2 (`PRD/` y `SRS/`), asegurando además alinear `package.json` con la arquitectura descrita en `README.md`.
