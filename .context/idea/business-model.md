# Business Model Canvas — E2E Framework Boilerplate (MVP)

> **Fase 1: Constitution** | **Vertical:** Developer Tools / QA Automation  
> **Licencia base:** MIT (Open Source) | **Autor:** Marttin Roman  
> **Fuente de idea inicial:** [README.md](../../README.md)

---

## 1. Problem Statement

Los equipos de ingeniería que despliegan con alta frecuencia dependen de pruebas end-to-end (E2E) para proteger flujos críticos de negocio antes de llegar a producción. Sin embargo, al no partir de una arquitectura estandarizada y modular, las suites E2E tienden a degradarse en poco tiempo: aparecen pruebas frágiles (*flaky tests*) con falsos positivos, acoplamiento excesivo entre selectores y lógica de negocio, y tiempos de ejecución en CI/CD que bloquean los Pull Requests.

Cuando la fricción del pipeline supera el valor percibido, los desarrolladores comienzan a ignorar, omitir o reintentar manualmente los *checks* de CI. El resultado directo es pérdida de velocidad de entrega, horas de ingeniería invertidas en depuración de pruebas inestables y regresiones críticas escapando a producción.

**La solución (MVP):** Un boilerplate *production-ready* sobre **Playwright + TypeScript 5.x (strict) + Bun/Node.js 18+** estructurado con el patrón **KATA Architecture & Page Object Model** de 5 capas (`TestContext` → `UiBase` → `Page Objects/ATCs` → `Test Fixtures` → `Spec Files`), integrado con **Allure Report / Playwright HTML Report** y **GitHub Actions** desde el primer commit.

---

## 2. Business Model Canvas (9 Bloques)

### 1. Customer Segments (Segmentos de clientes)

- **Segmento primario — Equipos de ingeniería y QA Automation (startups y scale-ups, 5–50 devs):** necesitan levantar una suite E2E confiable en días en lugar de semanas, sin diseñar arquitectura desde cero ni pagar licencias propietarias.
- **Segmento secundario — SDETs, QA Leads y desarrolladores Full-Stack individuales:** adoptan el repositorio como estándar base para proyectos nuevos o migraciones desde frameworks heredados (Selenium/Cypress).
- **Segmento de monetización indirecta (MVP) — Empresas con suites E2E inestables o ausentes:** buscan acompañamiento técnico puntual (auditoría, setup inicial o capacitación) para reducir *flakiness* y tiempos de CI.

### 2. Value Propositions (Propuestas de valor)

- **Cero *flakiness* por diseño:** locators dinámicos con *auto-waiting* y contextos de navegador aislados por prueba.
- **Alto rendimiento en CI/CD:** ejecución paralela multi-navegador con potencial de reducción de hasta **75%** en el tiempo del pipeline (según referencia del proyecto).
- **Arquitectura KATA en 5 capas lista para producción:** separación estricta de configuración (`TestContext`), wrappers de Playwright (`UiBase`), Atomic Test Components (`Page Objects`), inyección de dependencias (`Test Fixtures`) y escenarios (`Spec Files`).
- **Developer Experience (DX) inmediata:** TypeScript estricto, comandos simples (`bun run test:e2e`, `playwright test --ui`), reportes unificados (Allure + HTML) y trazas/videos/capturas automáticas ante fallos en GitHub Actions.
- **Adopción sin riesgo:** código abierto bajo licencia MIT, sin *vendor lock-in*.

### 3. Channels (Canales)

- **Descubrimiento orgánico y comunidad:** repositorio público en GitHub (`marttinroman/e2e-framework-boilerplate`), portafolio (`marttinroman.github.io`) y publicaciones técnicas en LinkedIn.
- **Distribución directa:** `git clone` / *Use this template* en GitHub y ejecución local/CI mediante Bun o Node.js 18+.
- **Conversión de servicios:** contacto directo por LinkedIn y correo (`marttinroman@gmail.com`) enlazados en el README.

### 4. Customer Relationships (Relación con clientes)

- **Self-service automatizado (Open Source):** documentación de *quickstart* ejecutable en < 10 minutos, ejemplos de arquitectura y workflow de CI listo para usar.
- **Comunidad asíncrona:** soporte y retroalimentación vía GitHub Issues, Pull Requests y Discussions.
- **Consultoría directa (bajo demanda):** relación 1:1 para equipos que soliciten adaptación de arquitectura, integración con su CI o *onboarding* técnico.

### 5. Revenue Streams (Fuentes de ingresos — enfoque MVP)

El repositorio core permanece **100% gratuito (MIT)** para maximizar adopción, estrellas y autoridad técnica. En la etapa MVP, el valor económico se captura por:

| Fuente | Modelo | Meta inicial MVP |
| --- | --- | --- |
| **Setup & Implementación llave en mano** | Proyecto de precio fijo o por horas | Adaptar el boilerplate a 1–2 equipos piloto |
| **Auditoría de suites E2E / reducción de *flakiness*** | Consultoría puntual | 1 diagnóstico técnico por trimestre |
| **Posicionamiento profesional / Lead generation** | Marca personal (Senior QA / SDET) | Inbound de roles senior o contratos freelance |

### 6. Key Resources (Recursos clave)

- **Arquitectura base y código fuente:** capas KATA, fixtures tipados, configuración estricta de TypeScript/ESLint/Prettier y workflow `.github/workflows/ci.yml`.
- **Documentación y *developer experience*:** `README.md`, `.context/` y guías de uso con Bun/Node.js.
- **Capital intelectual:** experiencia del autor en automatización E2E, SDET y arquitecturas Playwright.
- **Infraestructura gratuita de distribución:** GitHub (hosting de código, Issues y GitHub Actions).

### 7. Key Activities (Actividades clave)

1. Mantener el boilerplate funcional, tipado y alineado con versiones actuales de **Playwright (1.40+)**, **TypeScript 5.x** y **Bun**.
2. Garantizar que el flujo de instalación y ejecución en verde (`ci.yml`) funcione en un entorno limpio sin fricción.
3. Escribir documentación concisa, ejemplos reproducibles de ATCs y reportes Allure/HTML.
4. Publicar contenido técnico (casos de uso, métricas de paralelización y arquitectura KATA) para atraer adoptantes y leads.
5. Responder Issues/PRs y recolectar feedback de los primeros usuarios del template.

### 8. Key Partners (Socios clave)

- **Ecosistema Open Source / Herramientas base:** Microsoft (Playwright), TypeScript, Bun / Node.js y Allure Report.
- **Plataforma de hosting y CI/CD:** GitHub (repositorios, templates y GitHub Actions Linux VM matrix).
- **Comunidades de QA/Engineering:** grupos de SDETs, desarrolladores TypeScript y redes profesionales (LinkedIn) que amplifican la difusión orgánica.

### 9. Cost Structure (Estructura de costos — MVP lean)

El MVP opera con una estructura de **bajo costo fijo** aprovechando capas gratuitas:

| Categoría | Recurso | Costo mensual estimado (MVP) |
| --- | --- | --- |
| **Repositorio y CI/CD** | GitHub (repo público + Actions en VMs Linux) | $0 (tier gratuito para repos públicos) |
| **Reportes y tooling** | Playwright, Allure CLI, Bun, ESLint/Prettier | $0 (Open Source) |
| **Presencia web** | Portafolio en GitHub Pages (`marttinroman.github.io`) | $0 |
| **Costo principal (tiempo)** | Mantenimiento, docs y soporte comunitario | ~4–8 h/mes del autor |

---

## 3. MVP Hypothesis (Hipótesis a validar)

1. **Hipótesis de adopción / *Time-to-First-Green-Test*:**  
   *Creemos que* los QA Engineers y devs con experiencia en TypeScript pueden clonar el repositorio, instalar dependencias/navegadores y ejecutar la suite E2E base en verde **en menos de 10 minutos** siguiendo únicamente el `README.md`.  
   **Métrica de validación:** ≥ 80% de los primeros 10 usuarios de prueba logran correr `test:e2e` sin abrir soporte adicional ni modificar configuración manual.

2. **Hipótesis de calidad y velocidad (KATA + paralelismo):**  
   *Creemos que* la combinación de locators dinámicos con *auto-waiting*, aislamiento por contexto y ejecución paralela en Playwright reduce la tasa de falsos positivos a **< 2%** y el tiempo de ejecución en CI hasta en **un 50–75%** frente a una suite secuencial equivalente.  
   **Métrica de validación:** 20 ejecuciones consecutivas en GitHub Actions con 0 fallos intermitentes por sincronización y medición comparativa de duración (secuencial vs. paralelo multi-browser).

3. **Hipótesis de tracción y conversión (Open Source → Oportunidades):**  
   *Creemos que* posicionar el repositorio como arquitectura de referencia con reporte Allure + CI integrado genera interés orgánico medible y conversaciones calificadas de consultoría o contratación.  
   **Métrica de validación (primeros 60 días post-lanzamiento):** ≥ 25 estrellas o forks en GitHub, ≥ 5 clones/usos reales reportados y al menos 2 consultas inbound (consultoría, auditoría o proyecto E2E) provenientes de GitHub o LinkedIn.

---

**Siguiente paso sugerido en Fase 1:** Ejecutar `.prompts/fase-1-constitution/market-context.md` para complementar `.context/idea/market-context.md` con el análisis de mercado y competencia.
