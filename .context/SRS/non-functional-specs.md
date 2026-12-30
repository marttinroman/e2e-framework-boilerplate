# Non-Functional Specifications — E2E Framework Boilerplate (MVP)

> **Fase 2: SRS** | **Fuentes:** [executive-summary.md](../PRD/executive-summary.md) · [functional-specs.md](./functional-specs.md)  
> **Stack real:** Playwright 1.40+ · TypeScript 5.x (strict) · Bun / Node.js 18+ · Allure Report · GitHub Actions

---

## 1. Performance

- **Time-to-First-Green-Test (Setup + 1.ª corrida):** **< 10 minutos** desde `git clone` siguiendo `README.md` (incluyendo descarga inicial de binarios Playwright).
- **Aceleración por paralelismo:** reducción de **50%–75%** en tiempo total de ejecución CI frente a ejecución secuencial equivalente (matriz / múltiples *workers*).
- **Overhead por test aislado:** creación de `BrowserContext` < **300 ms** en entorno local/CI estándar Linux.
- **CI Pipeline Duration (suite base MVP):** < **5 minutos** por Pull Request en runner Ubuntu de GitHub Actions.
- **Tamaño de artefactos:** retención de *traces*/videos solo en fallos o primer reintento (`retain-on-failure` / `on-first-retry`) para evitar bloat de almacenamiento.

---

## 2. Security

- **Gestión de secretos:** ninguna credencial, token o URL privada debe hardcodearse en el código. Uso exclusivo de `.env` local (ignorado en `.gitignore`) y GitHub Actions Secrets en CI.
- **Validación de entrada / entorno:** `TestContext` valida variables críticas (`BASE_URL`, timeouts) antes de iniciar pruebas (*fail-fast*).
- **Aislamiento de sesión:** cada test ejecuta en un `BrowserContext` independiente; prohibido compartir cookies o `localStorage` no explícito entre pruebas concurrentes.
- **Cadena de suministro:** lockfile versionado (`bun.lock`) y ejecución de workflows de GitHub Actions con permisos mínimos (`contents: read`).

---

## 3. Scalability

- **Escalabilidad horizontal en CI:** diseño *stateless* de specs y fixtures que permite escalar mediante `--workers` o *sharding* (`--shard=1/N`) en GitHub Actions matrix.
- **Escalabilidad modular del código:** la arquitectura KATA en 5 capas permite pasar de 5 a 200+ escenarios agregando Page Objects/ATCs y Specs sin modificar `TestContext` ni `UiBase`.
- **Reutilización agnóstica:** soporte de fixtures selectivos (`{ api }` sin navegador vs. `{ ui }` con navegador) para optimizar recursos de CPU/RAM.

---

## 4. Accessibility (como capacidad verificable en E2E)

- **Locators accesibles por defecto:** priorizar `getByRole`, `getByLabel` y `getByText` en Page Objects (Capa 3), promoviendo indirección compatible con WCAG 2.1 Level AA en las aplicaciones probadas.
- **Compatibilidad de reportes:** los reportes HTML (Playwright y Allure) son navegables por teclado y con contraste legible.

---

## 5. Browser & Platform Support

- **Navegadores Desktop (matriz Playwright):**
  - Chromium (versión empaquetada por Playwright 1.40+)
  - Firefox (versión empaquetada por Playwright 1.40+)
  - WebKit / Safari engine (versión empaquetada por Playwright 1.40+)
- **Sistemas operativos:**
  - **CI/CD:** Ubuntu Linux (GitHub Actions runners `ubuntu-latest`)
  - **Desarrollo local:** macOS, Linux y Windows (via Bun o Node.js 18+)

---

## 6. Reliability

- **Tasa de falsos positivos (*flakiness*):** **< 2%** en 20 ejecuciones consecutivas en CI (meta: 0 fallos por sincronización).
- **Política de reintentos:** `retries: 0` en local (feedback rápido) y `retries: 1–2` en CI para distinguir errores transitorios de red de defectos reales.
- **Diagnóstico determinista:** ante cualquier fallo, el sistema debe producir evidencia suficiente (trace, screenshot, video y log) en `test-results/`.
- **Recuperación / limpieza:** *teardown* automático de contextos y procesos de navegador incluso ante excepciones o timeouts.

---

## 7. Maintainability

- **TypeScript estricto:** `strict: true` habilitado en `tsconfig.json`, cero `any` implícitos.
- **Linting & Formatting:** ESLint + Prettier integrados con *pre-commit hooks* (Husky + `lint-staged`).
- **Convenciones de diseño:** imports con aliases (`@api/`, `@schemas/`, `@utils/`), máximo 2 parámetros posicionales por método (3+ → objeto) y documentación sincronizada con `package.json`.
- **Documentación viva:** `README.md`, `.context/` y `AGENTS.md` actualizados junto con los cambios arquitectónicos.
