import { faker } from '@faker-js/faker';

export interface EnvironmentConfig {
  baseUrl: string
  apiBaseUrl: string
  defaultTimeoutMs: number
  testUserEmail: string
  testUserPassword: string
}

function parseValidUrl(rawValue: string, name: string): string {
  try {
    const parsed = new URL(rawValue);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      throw new Error(`Invalid protocol for ${name}: ${parsed.protocol}`);
    }
    return parsed.toString().replace(/\/$/, '');
  }
  catch {
    throw new Error(
      `Invalid ${name}="${rawValue}". Copy .env.example to .env and provide a valid HTTP/HTTPS URL.`,
    );
  }
}

export class TestContext {
  public readonly config: EnvironmentConfig;
  public readonly faker = faker;

  constructor(overrides?: Partial<EnvironmentConfig>) {
    const rawBaseUrl = overrides?.baseUrl ?? process.env.BASE_URL ?? 'http://127.0.0.1:4173';
    const rawApiBaseUrl = overrides?.apiBaseUrl ?? process.env.API_BASE_URL ?? `${rawBaseUrl}/api`;
    const timeoutRaw = Number(overrides?.defaultTimeoutMs ?? process.env.DEFAULT_TIMEOUT_MS ?? 30_000);

    if (!Number.isFinite(timeoutRaw) || timeoutRaw <= 0) {
      throw new Error(
        `Invalid DEFAULT_TIMEOUT_MS="${timeoutRaw}". Provide a positive number in milliseconds.`,
      );
    }

    this.config = {
      baseUrl: parseValidUrl(rawBaseUrl, 'BASE_URL'),
      apiBaseUrl: parseValidUrl(rawApiBaseUrl, 'API_BASE_URL'),
      defaultTimeoutMs: timeoutRaw,
      testUserEmail: overrides?.testUserEmail ?? process.env.TEST_USER_EMAIL ?? 'qa.user@example.com',
      testUserPassword: overrides?.testUserPassword ?? process.env.TEST_USER_PASSWORD ?? 'StrongPassword123!',
    };
  }
}
