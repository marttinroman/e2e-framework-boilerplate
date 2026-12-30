# User Journeys — E2E Framework Boilerplate (MVP)

> **Fase 2: PRD** | **Fuentes:** [user-personas.md](./user-personas.md) · [mvp-scope.md](./mvp-scope.md)

---

## Journey 1 (Happy Path): Clonado, setup y primer test E2E en verde

- **Persona:** Sofía Méndez (Senior QA Automation Engineer / SDET)
- **Scenario:** Sofía acaba de ser designada para armar la suite E2E de una scale-up y quiere validar si `e2e-framework-boilerplate` cumple como base estándar en menos de 10 minutos.
- **Steps:**
  - **Step 1:**
    - *User Action:* Clona el repositorio y lee la sección *Quickstart* del `README.md`.
    - *System Response:* El repositorio se descarga con la estructura KATA clara, `.env.example`, `package.json` alineado y workflow `.github/workflows/ci.yml`.
    - *Pain Point:* Si el `README.md` lista scripts inexistentes en `package.json`, se genera desconfianza inmediata.
  - **Step 2:**
    - *User Action:* Ejecuta `bun install` y `bunx playwright install --with-deps`.
    - *System Response:* Se instalan dependencias TypeScript/Playwright y binarios de navegadores sin conflictos de versiones.
    - *Pain Point:* Descarga lenta de binarios o errores de permisos de sistema en Linux/CI.
  - **Step 3:**
    - *User Action:* Copia `.env.example` a `.env` y ejecuta `bun run test:e2e`.
    - *System Response:* Playwright corre los *Spec Files* de ejemplo en paralelo con contextos aislados y muestra resumen en consola + HTML Report.
    - *Pain Point:* Variables de entorno faltantes sin mensaje claro de validación.
  - **Step 4:**
    - *User Action:* Ejecuta `bun run report:generate && bun run report:open`.
    - *System Response:* Se genera el reporte Allure con pasos, tiempos y etiquetas, y se abre en el navegador.
    - *Pain Point:* Allure CLI o Java no instalado localmente en la máquina del usuario.
- **Expected Outcome:** Sofía obtiene su primera suite E2E en verde y reporte visual en **< 10 minutos**, lista para extender con el primer flujo real de su producto.
- **Alternative Paths / Edge Cases:**
  - Si el usuario usa Node.js en lugar de Bun, debe poder ejecutar los equivalentes `npm install` y `npx playwright test` sin errores.
  - Si no tiene Allure CLI instalado localmente, el Playwright HTML Report debe seguir disponible como alternativa cero-dependencias.

---

## Journey 2 (Edge Case 1): Falla de validación / entorno mal configurado (`.env` faltante o inválido)

- **Persona:** Mateo Paredes (Full-Stack Developer)
- **Scenario:** Mateo hace *checkout* del repositorio en una máquina nueva y ejecuta `bun run test:e2e` sin crear `.env` ni definir `BASE_URL`.
- **Steps:**
  - **Step 1:**
    - *User Action:* Corre `bun run test:e2e` directamente tras `bun install`.
    - *System Response:* `TestContext` (Capa 1) detecta que falta `BASE_URL` o la configuración mínima requerida y falla rápido (*fail-fast*) con un mensaje descriptivo.
    - *Pain Point:* Si no hay validación temprana, cada test falla individualmente con timeouts confusos o errores de red (`ERR_INVALID_URL`).
  - **Step 2:**
    - *User Action:* Revisa el mensaje de error indicando qué variable falta y que debe copiar `.env.example`.
    - *System Response:* El mensaje referencia exactamente el archivo `.env.example` y la clave esperada.
    - *Pain Point:* Mensajes genéricos que no indican cómo corregir el problema en segundos.
  - **Step 3:**
    - *User Action:* Crea `.env` con la URL correcta y vuelve a correr `bun run test:e2e --project=chromium`.
    - *System Response:* La suite arranca normalmente y finaliza en verde solo sobre Chromium.
    - *Pain Point:* Reejecutar los 3 navegadores innecesariamente durante una verificación rápida local.
- **Expected Outcome:** Mateo identifica y corrige la mala configuración en **< 2 minutos** gracias al comportamiento *fail-fast* de `TestContext`.
- **Alternative Paths / Edge Cases:**
  - Si `BASE_URL` apunta a un entorno caído o sin respuesta, Playwright aborta con timeout controlado y genera *trace* de red en vez de colgar el proceso indefinidamente.

---

## Journey 3 (Edge Case 2): Test fallido en Pull Request (CI/CD) y depuración por artefactos

- **Persona:** Mateo Paredes (Full-Stack Developer) + Camila Navarro (Engineering Manager)
- **Scenario:** Mateo abre un Pull Request con un cambio de UI que rompe un selector crítico; GitHub Actions detecta el fallo.
- **Steps:**
  - **Step 1:**
    - *User Action:* Hace `git push` y abre el PR en GitHub.
    - *System Response:* `.github/workflows/ci.yml` se dispara automáticamente y ejecuta la suite en paralelo.
    - *Pain Point:* Si el CI no corre en paralelo, la espera bloquea el flujo de revisión del equipo.
  - **Step 2:**
    - *User Action:* Observa que el check del PR marca estado rojo y entra al log del job fallido.
    - *System Response:* Playwright reintenta según política configurada para descartar *flakiness* transitorio; al confirmar fallo real, marca el PR en rojo y sube artifacts (trace `.zip`, screenshot `.png`, video `.webm` y reporte HTML/Allure).
    - *Pain Point:* Si no se suben artifacts en `if: always()` / `if: failure()`, el fallo no puede depurarse sin reproducir en local.
  - **Step 3:**
    - *User Action:* Descarga el *trace* y lo abre con `npx playwright show-trace` (o revisa el reporte) para identificar el locator exacto que cambió.
    - *System Response:* Se visualiza la línea exacta, snapshot del DOM, requests de red y captura del momento del fallo.
    - *Pain Point:* Trazas demasiado pesadas si se graban para todos los tests en verde en lugar de `on-first-retry` / `retain-on-failure`.
- **Expected Outcome:** Mateo corrige el selector en el `Page Object` (Capa 3) sin tocar el `Spec File`, vuelve a empujar y el PR pasa a verde; Camila confirma la trazabilidad sin regresiones en producción.
- **Alternative Paths / Edge Cases:**
  - Si ocurre un timeout de red externo en CI, la política controlada de reintento (`retries: 1–2` en CI) evita bloquear el PR por un blip aislado, registrándolo en el reporte como *flaky* para seguimiento posterior.
