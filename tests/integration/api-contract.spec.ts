import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { expect, test } from '@components/TestFixture';
import { parse } from 'yaml';

interface OpenApiSchemaObject {
  enum?: string[]
  required?: string[]
  properties?: Record<string, OpenApiSchemaObject>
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

function assertRequiredKeys(payload: Record<string, unknown>, schemaName: string): void {
  const schema = contract.components.schemas[schemaName];
  expect(schema, `Schema ${schemaName} must exist in OpenAPI spec`).toBeDefined();
  for (const key of schema.required ?? []) {
    expect(payload, `Expected required key "${key}" for ${schemaName}`).toHaveProperty(key);
  }
}

test.describe('API Contract Validation (OpenAPI 3.0.3)', () => {
  test('validates /api/health response against HealthResponse schema without browser', async ({ api }) => {
    expect(contract.openapi).toBe('3.0.3');
    expect(contract.paths).toHaveProperty('/api/health');

    const response = await api.client.get('/health');
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/json');

    const body = (await response.json()) as Record<string, unknown>;
    assertRequiredKeys(body, 'HealthResponse');
    expect(body.success).toBe(true);
    expect(contract.components.schemas.HealthResponse.enum ?? ['ok', 'degraded']).toContain(body.status);
  });

  test('validates /api/auth/login contract for 400 validation, 401 unauthorized, and 200 success', async ({ api, ctx }) => {
    expect(contract.paths).toHaveProperty('/api/auth/login');

    const badReq = await api.client.post('/auth/login', {
      data: { email: 'invalid-email', password: '123' },
    });
    expect(badReq.status()).toBe(400);
    assertRequiredKeys((await badReq.json()) as Record<string, unknown>, 'ErrorResponse');

    const unauth = await api.client.post('/auth/login', {
      data: { email: ctx.faker.internet.email(), password: 'WrongPassword123!' },
    });
    expect(unauth.status()).toBe(401);
    assertRequiredKeys((await unauth.json()) as Record<string, unknown>, 'ErrorResponse');

    const ok = await api.client.post('/auth/login', {
      data: { email: ctx.config.testUserEmail, password: ctx.config.testUserPassword },
    });
    expect(ok.status()).toBe(200);
    const loginBody = (await ok.json()) as { success: boolean, data: Record<string, unknown> };
    assertRequiredKeys(loginBody, 'LoginResponse');
    expect(typeof loginBody.data.accessToken).toBe('string');
    expect(typeof loginBody.data.expiresIn).toBe('number');
  });

  test('validates /api/items CRUD lifecycle and auth guards against OpenAPI schemas', async ({ api, ctx }) => {
    expect(contract.paths).toHaveProperty('/api/items');
    expect(contract.paths).toHaveProperty('/api/items/{id}');

    // Unauthenticated guard -> 401 ErrorResponse
    const unauthList = await api.client.get('/items');
    expect(unauthList.status()).toBe(401);
    assertRequiredKeys((await unauthList.json()) as Record<string, unknown>, 'ErrorResponse');

    // Authenticate
    const login = await api.client.post('/auth/login', {
      data: { email: ctx.config.testUserEmail, password: ctx.config.testUserPassword },
    });
    expect(login.status()).toBe(200);
    const { data: authData } = (await login.json()) as { data: { accessToken: string } };
    const authHeaders = { Authorization: `Bearer ${authData.accessToken}` };

    // Validation error -> 400 ErrorResponse
    const invalidCreate = await api.client.post('/items', {
      headers: authHeaders,
      data: { name: 'a' },
    });
    expect(invalidCreate.status()).toBe(400);
    assertRequiredKeys((await invalidCreate.json()) as Record<string, unknown>, 'ErrorResponse');

    // Create -> 201 ItemResponse
    const createRes = await api.client.post('/items', {
      headers: authHeaders,
      data: {
        name: `Contract Item ${ctx.faker.string.alphanumeric(6)}`,
        description: 'Created by OpenAPI contract test',
      },
    });
    expect(createRes.status()).toBe(201);
    const createdBody = (await createRes.json()) as { success: boolean, data: Record<string, unknown> };
    assertRequiredKeys(createdBody, 'ItemResponse');
    assertRequiredKeys(createdBody.data, 'Item');
    const createdId = String(createdBody.data.id);

    // List -> 200 ItemListResponse containing created item
    const listRes = await api.client.get('/items', { headers: authHeaders });
    expect(listRes.status()).toBe(200);
    const listBody = (await listRes.json()) as { success: boolean, data: Array<Record<string, unknown>> };
    assertRequiredKeys(listBody, 'ItemListResponse');
    expect(listBody.data.some(item => item.id === createdId)).toBe(true);

    // Delete -> 200 GenericSuccessResponse
    const deleteRes = await api.client.delete(`/items/${createdId}`, { headers: authHeaders });
    expect(deleteRes.status()).toBe(200);
    assertRequiredKeys((await deleteRes.json()) as Record<string, unknown>, 'GenericSuccessResponse');

    // Delete again -> 404 ErrorResponse
    const missingDelete = await api.client.delete(`/items/${createdId}`, { headers: authHeaders });
    expect(missingDelete.status()).toBe(404);
    assertRequiredKeys((await missingDelete.json()) as Record<string, unknown>, 'ErrorResponse');
  });
});
