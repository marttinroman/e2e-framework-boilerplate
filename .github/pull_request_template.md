## Summary

<!-- Concise summary of what this PR changes and why. -->

Closes #

## Type of Change

- [ ] `feat`: New functionality / Playwright pattern
- [ ] `fix`: Bug fix or lint/config correction
- [ ] `test`: E2E, API contract, or accessibility tests
- [ ] `docs`: Documentation / `.context/` updates
- [ ] `ci`: GitHub Actions / sharding / reporting workflow
- [ ] `chore`: Maintenance / templates / dependencies

## KATA Architecture Checklist

- [ ] Changes respect the 5-layer KATA boundaries (`TestContext` → `UiBase`/`ApiBase` → `Page Objects/ATCs` → `TestFixture` → `Spec Files`)
- [ ] No fixed sleeps (`waitForTimeout`); dynamic auto-waiting assertions only
- [ ] Locators are inline in ATCs (extracted only if reused 2+ times)
- [ ] No secrets, `.env`, or generated artifacts (`allure-report/`, `playwright-report/`, `blob-report/`, `.auth/`) committed

## Verification

- [ ] `bun run typecheck` passed
- [ ] `bun run lint` passed
- [ ] `bun run test:e2e:chromium` passed
- [ ] `bun run test:api` passed
