# Functional Specifications — E2E Framework Boilerplate (MVP)

> **Fase 2: SRS** | **Fuentes:** [mvp-scope.md](../PRD/mvp-scope.md) · [executive-summary.md](../PRD/executive-summary.md)  
> **Trazabilidad:** Mapeo **1:1** entre las 16 User Stories del PRD (`US 1.1`–`US 5.3`) y `FR-001`–`FR-016`.

---

## EPIC-E2E-001: Configuración base y entorno de ejecución

### FR-001: El boilerplate debe permitir instalar dependencias y navegadores con Bun o Node.js 18+

- **Relacionado a:** EPIC-E2E-001, US 1.1
- **Input:**
  - Runtime: Bun >= 1.x o Node.js >= 18.x
  - Comandos de instalación (`bun install` / `npm install` + `playwright install --with-deps`)
- **Processing:**
  - Resolver dependencias declaradas en `package.json` y lockfile.
  - Descargar binarios de Chromium, Firefox y WebKit gestionados por Playwright.
- **Output:**
  - `node_modules/` y caché de navegadores Playwright listos para ejecutar pruebas.
  - Error descriptivo si la versión del runtime o dependencias de sistema no cumplen requisitos.
- **Validations:**
  - Sin conflictos de peer dependencies.
  - Compatibilidad con Linux (GitHub Actions) y macOS/Windows locales.

### FR-002: El sistema debe permitir configurar URLs y credenciales mediante `.env`

- **Relacionado a:** EPIC-E2E-001, US 1.2
- **Input:**
  - Archivo `.env` (o variables de entorno en CI) basado en `.env.example` (ej. `BASE_URL`, timeouts, credenciales de prueba).
- **Processing:**
  - Cargar variables al iniciar el runner / `TestContext`.
  - Validar presencia y formato mínimo de variables requeridas antes de ejecutar tests.
- **Output:**
  - Objeto tipado de configuración accesible en las capas KATA.
  - Fallo rápido (*fail-fast*) con mensaje explícito si falta una variable obligatoria.
- **Validations:**
  - `BASE_URL` debe ser una URL HTTP/HTTPS válida.
  - `.env` debe permanecer excluido en `.gitignore` para evitar filtrar secretos.

### FR-003: El repositorio debe proveer TypeScript estricto, ESLint y Prettier preconfigurados

- **Relacionado a:** EPIC-E2E-001, US 1.3
- **Input:**
  - Archivos `.ts`, `.json`, `.md`, `.yml`/`.yaml` modificados por el usuario.
  - Comandos `lint`, `lint:fix`, `format` y `format:check`.
- **Processing:**
  - Ejecutar análisis estático de tipos (`strict: true`), reglas de ESLint y formato de Prettier.
- **Output:**
  - Código de salida `0` si cumple reglas; lista de archivo/línea/regla en caso de incumplimiento.
- **Validations:**
  - Imports mediante path aliases (`@api/`, `@schemas/`, `@utils/`, etc.) sin rutas relativas frágiles.
  - Cero errores de compilación TypeScript en modo `strict`.

---

## EPIC-E2E-002: Arquitectura KATA de 5 capas

### FR-004: El framework debe proveer `TestContext` (Capa 1) como base compartida

- **Relacionado a:** EPIC-E2E-002, US 2.1
- **Input:**
  - Variables de entorno validadas y utilidades agnósticas (ej. Faker para datos sintéticos).
- **Processing:**
  - Inicializar la configuración de ejecución, helpers agnósticos y generadores de datos aislados.
- **Output:**
  - Clase base `TestContext` heredable por `UiBase` y `ApiBase`.
- **Validations:**
  - No debe acoplarse a APIs de navegador (`Page`) ni a endpoints de dominio específicos.

### FR-005: El framework debe proveer `UiBase` (Capa 2) con wrappers y *auto-waiting*

- **Relacionado a:** EPIC-E2E-002, US 2.2
- **Input:**
  - Instancia `Page` de Playwright, locators semánticos/dinámicos y parámetros de acción.
- **Processing:**
  - Exponer helpers reutilizables de navegación, clic, escritura y espera basada en estado del DOM/red (sin `waitForTimeout` fijos).
- **Output:**
  - Interacciones deterministas con manejo de errores claro y propagado (*fail-fast* en métodos públicos).
- **Validations:**
  - Prohibido el uso de sleeps arbitrarios en helpers base.
  - Máximo 2 parámetros posicionales (3+ → objeto de parámetros).

### FR-006: El boilerplate debe incluir `Page Objects` de ejemplo (Capa 3) con patrón ATC

- **Relacionado a:** EPIC-E2E-002, US 2.3
- **Input:**
  - Datos tipados del flujo de prueba (ej. credenciales o payload de formulario).
- **Processing:**
  - Ejecutar un Atomic Test Component (ATC) completo que represente un mini-flujo de usuario con aserciones fijas del componente.
- **Output:**
  - Estado esperado de UI verificado o datos resultantes devueltos al test spec.
- **Validations:**
  - Un ATC no debe invocar a otro ATC.
  - Locators definidos inline y extraídos únicamente cuando se reutilicen 2+ veces.

### FR-007: El framework debe proveer `Test Fixtures` tipados (Capa 4) hacia `Spec Files` (Capa 5)

- **Relacionado a:** EPIC-E2E-002, US 2.4
- **Input:**
  - Definición de test en `Spec File` declarando el fixture requerido (`{ ui }`, `{ api }` o `{ test }`).
- **Processing:**
  - Inyectar instancias aisladas por test con un `BrowserContext` limpio (en tests UI/híbridos) o sin abrir navegador (en tests API puros).
- **Output:**
  - Ejecución independiente y paralela sin fuga de cookies, sesión ni estado entre specs.
- **Validations:**
  - Tear-down automático del contexto al finalizar cada prueba (en éxito o fallo).

---

## EPIC-E2E-003: Ejecución paralela y multi-navegador

### FR-008: El sistema debe permitir ejecutar la suite E2E en modo *headless* mediante `test:e2e`

- **Relacionado a:** EPIC-E2E-003, US 3.1
- **Input:**
  - Comando `bun run test:e2e` (o equivalente `npm run test:e2e`) con flags opcionales de Playwright.
- **Processing:**
  - Descubrir archivos `*.spec.ts`, resolver fixtures y ejecutar los escenarios en modo *headless*.
- **Output:**
  - Resumen de aprobados, fallidos, *flaky* y omitidos en stdout; exit code `0` si todo pasa o `1` si existe fallo real.
- **Validations:**
  - El script `test:e2e` debe existir en `package.json` y coincidir con `README.md`.

### FR-009: El sistema debe soportar depuración interactiva con Playwright UI Mode

- **Relacionado a:** EPIC-E2E-003, US 3.2
- **Input:**
  - Comando `bunx playwright test --ui`.
- **Processing:**
  - Levantar la interfaz interactiva de Playwright con *time-travel*, inspector de locators y recarga por cambio.
- **Output:**
  - Sesión visual de depuración local paso a paso con snapshots de DOM y llamadas de red.
- **Validations:**
  - No debe bloquear ni alterar el comportamiento en modo *headless*/CI.

### FR-010: El sistema debe ejecutar pruebas en paralelo por proyecto de navegador

- **Relacionado a:** EPIC-E2E-003, US 3.3
- **Input:**
  - Configuración de `projects` (`chromium`, `firefox`, `webkit`) y flag opcional `--project=<nombre>`.
- **Processing:**
  - Distribuir specs/tests entre múltiples *workers* usando `fullyParallel` y contextos aislados.
- **Output:**
  - Resultados separados por navegador y reducción medible del tiempo total respecto a ejecución secuencial.
- **Validations:**
  - Sin colisiones de estado o datos entre *workers* concurrentes.

---

## EPIC-E2E-004: Reportabilidad y depuración

### FR-011: El sistema debe permitir generar y abrir reportes Allure

- **Relacionado a:** EPIC-E2E-004, US 4.1
- **Input:**
  - Resultados crudos generados por el reporter Allure (`allure-results/`).
  - Comandos `bun run report:generate` y `bun run report:open`.
- **Processing:**
  - Transformar los resultados JSON en un sitio estático HTML (`allure-report/`) y servirlo localmente.
- **Output:**
  - Reporte Allure navegable con métricas, historial de pasos, duración y adjuntos de fallo.
- **Validations:**
  - Carpetas `allure-results/` y `allure-report/` ignoradas en `.gitignore`.

### FR-012: El sistema debe generar Playwright HTML Report sin dependencias externas

- **Relacionado a:** EPIC-E2E-004, US 4.2
- **Input:**
  - Ejecución de cualquier suite mediante Playwright.
- **Processing:**
  - Emitir el reporte HTML nativo de Playwright (`playwright-report/`) configurado para no bloquear CI (`open: 'never'` en CI).
- **Output:**
  - Reporte HTML interactivo autocontenido con filtrado por estado y proyecto de navegador.
- **Validations:**
  - Disponible incluso si el usuario no tiene Java ni Allure CLI instalados.

### FR-013: El sistema debe capturar *traces*, capturas de pantalla y videos ante fallos

- **Relacionado a:** EPIC-E2E-004, US 4.3
- **Input:**
  - Fallo o reintento de un test E2E.
- **Processing:**
  - Grabar *trace* (`on-first-retry` / `retain-on-failure`), captura de pantalla (`only-on-failure`) y video (`retain-on-failure`) en `test-results/`.
- **Output:**
  - Artefactos adjuntados al reporte y listos para abrir con `playwright show-trace`.
- **Validations:**
  - No almacenar videos/traces pesados de pruebas exitosas para optimizar disco y tiempo en CI.

---

## EPIC-E2E-005: Integración continua (GitHub Actions) y documentación

### FR-014: El repositorio debe incluir un workflow de GitHub Actions en paralelo para PRs

- **Relacionado a:** EPIC-E2E-005, US 5.1
- **Input:**
  - Evento `pull_request` (y `push` a rama principal o `workflow_dispatch`).
- **Processing:**
  - `.github/workflows/ci.yml` instala dependencias, binarios de Playwright (con caché si aplica) y ejecuta la suite en matriz/paralelo sobre VMs Linux.
- **Output:**
  - Check de estado (verde/rojo) reportado directamente en el Pull Request.
- **Validations:**
  - Uso de `retries` acotados (1–2) en CI para tolerar blips de red sin ocultar fallos reales.
  - Timeouts explícitos por job para evitar pipelines colgados.

### FR-015: El workflow de CI debe publicar reportes y artefactos de fallo descargables

- **Relacionado a:** EPIC-E2E-005, US 5.2
- **Input:**
  - Finalización del job de pruebas (especialmente ante `failure()` o `always()`).
- **Processing:**
  - Subir `playwright-report/`, `allure-results/` (y/o `allure-report/`) y `test-results/` mediante `actions/upload-artifact`.
- **Output:**
  - Artifacts descargables desde la pestaña *Actions* del run con política de retención definida (ej. 7–14 días).
- **Validations:**
  - Los artifacts se suben incluso si el paso de tests termina con exit code distinto de `0`.

### FR-016: La documentación (`README.md`) debe reflejar fielmente los scripts y estructura real

- **Relacionado a:** EPIC-E2E-005, US 5.3
- **Input:**
  - Cambios en `package.json`, configuración de Playwright o estructura de carpetas.
- **Processing:**
  - Mantener sincronizados los comandos de *Quickstart*, ejecución, reportes y diagramas de capas entre `README.md`, `AGENTS.md` y el código.
- **Output:**
  - Guía *zero-to-green* reproducible sin pasos ocultos ni comandos rotos.
- **Validations:**
  - Todo script citado en `README.md` debe existir en `package.json` y ser verificable en CI.
