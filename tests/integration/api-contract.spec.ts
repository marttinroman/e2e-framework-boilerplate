import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { expect, test } from '@components/TestFixture';
import { parse } from 'yaml';

interface OpenApiSchemaObject {
  enum?: string[]
  required?: string[]
}

interface OpenApiDocument {
  openapi: string
  components: {
    schemas: Record<string, OpenApiSchemaObject>
  }
  paths: Record<string, unknown>
}

const contractPath = resolve(process.cwd(), '.context/SRS/api-contracts.yaml');
const contract = parse(readFileSync(contractPath, 'utf-8')) as OpenApiDocument;

test.describe('API Contract Validation (OpenAPI 3.0.3)', () => {
  test('validates /api/health response against HealthResponse schema without browser', async ({ api }) => {
    expect(contract.openapi).toBe('3.0.3');
    expect(contract.paths).toHaveProperty('/api/health');

    const healthSchema = contract.components.schemas.HealthResponse;
    expect(healthSchema).toBeDefined();

    const response = await api.client.get('/health');
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/json');

    const body = (await response.json()) as Record<string, unknown>;

    for (const requiredField of healthSchema.required ?? []) {
      expect(body).toHaveProperty(requiredField);
    }

    expect(typeof body.success).toBe('boolean');
    expect(body.success).toBe(true);
    expect(healthSchema.enum ?? ['ok', 'degraded']).toContain(body.status);
  });
});
