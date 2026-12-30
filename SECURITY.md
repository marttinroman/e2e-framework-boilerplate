# Security Policy

## Supported Versions

This boilerplate is maintained on the default branch (`main`). Security and dependency updates are applied continuously to `main`.

| Branch | Supported |
| --- | --- |
| `main` | Yes |
| Older snapshots / tags | Best effort |

## Reporting a Vulnerability

If you discover a security vulnerability in this repository (e.g., exposed secrets, unsafe workflow permissions, or dependency issues), please report it responsibly:

1. **Do not open a public GitHub Issue** with exploit details or credentials.
2. Email **marttinroman@gmail.com** with the subject `[SECURITY] e2e-framework-boilerplate — <short summary>`.
3. Include a concise description, reproduction steps, and suggested remediation if available.

You will receive an acknowledgment within **48 hours** and an action plan once verified.

## Built-In Security Controls

This project enforces the following baseline controls by default:

- **Secrets hygiene:** `.env`, auth storage states, and MCP config files containing credentials are excluded via `.gitignore`.
- **Fail-fast configuration validation:** `TestContext` validates `BASE_URL`, `API_BASE_URL`, and `DEFAULT_TIMEOUT_MS` before launching browsers.
- **Least-privilege CI/CD:** GitHub Actions workflows explicitly declare minimal permissions (`contents: read` for CI; `pages: write` and `id-token: write` only for the Pages deployment job).
- **Synthetic test data:** Tests rely on `@faker-js/faker` instead of real user PII or production credentials.
- **Bounded artifacts:** Playwright traces and videos are captured only on failure/retry with a `14-day` retention window in CI.
