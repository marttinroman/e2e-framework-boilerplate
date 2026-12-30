import type { IncomingMessage, ServerResponse } from 'node:http';
import { randomUUID } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { resolve } from 'node:path';

interface DemoItem {
  id: string
  name: string
  description?: string
  createdAt: string
}

const port = Number(process.env.DEMO_PORT ?? 4173);
const htmlPath = resolve(import.meta.dir, '../data/demo-app/index.html');
const htmlContent = readFileSync(htmlPath, 'utf-8');

const validTokens = new Set<string>();
const items = new Map<string, DemoItem>();

const demoEmail = process.env.TEST_USER_EMAIL ?? 'qa.user@example.com';
const demoPassword = process.env.TEST_USER_PASSWORD ?? 'StrongPassword123!';

function sendJson(res: ServerResponse, statusCode: number, payload: unknown): void {
  res.writeHead(statusCode, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(payload));
}

function sendError(res: ServerResponse, statusCode: number, code: string, message: string): void {
  sendJson(res, statusCode, { success: false, error: { code, message } });
}

async function readJsonBody(req: IncomingMessage): Promise<Record<string, unknown>> {
  return new Promise((resolveBody, rejectBody) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += String(chunk);
    });
    req.on('end', () => {
      if (!raw.trim()) {
        resolveBody({});
        return;
      }
      try {
        resolveBody(JSON.parse(raw) as Record<string, unknown>);
      }
      catch {
        rejectBody(new Error('INVALID_JSON'));
      }
    });
    req.on('error', rejectBody);
  });
}

function isAuthorized(req: IncomingMessage): boolean {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) {
    return false;
  }
  const token = header.slice('Bearer '.length).trim();
  return validTokens.has(token);
}

async function handleRequest(req: IncomingMessage, res: ServerResponse): Promise<void> {
  const url = (req.url ?? '/').split('?')[0];
  const method = req.method ?? 'GET';

  if ((url === '/health' || url === '/api/health') && method === 'GET') {
    sendJson(res, 200, { success: true, status: 'ok' });
    return;
  }

  if (url === '/api/auth/login' && method === 'POST') {
    let body: Record<string, unknown>;
    try {
      body = await readJsonBody(req);
    }
    catch {
      sendError(res, 400, 'VALIDATION_ERROR', 'Request body must be valid JSON.');
      return;
    }

    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const password = typeof body.password === 'string' ? body.password : '';
    if (!email.includes('@') || password.length < 8) {
      sendError(res, 400, 'VALIDATION_ERROR', 'Valid email and password (min 8 chars) are required.');
      return;
    }

    if (email !== demoEmail || password !== demoPassword) {
      sendError(res, 401, 'UNAUTHORIZED', 'Invalid credentials.');
      return;
    }

    const accessToken = `demo-${randomUUID()}`;
    validTokens.add(accessToken);
    sendJson(res, 200, {
      success: true,
      data: { accessToken, expiresIn: 3600 },
    });
    return;
  }

  if (url === '/api/items') {
    if (!isAuthorized(req)) {
      sendError(res, 401, 'UNAUTHORIZED', 'Missing or invalid Bearer token.');
      return;
    }

    if (method === 'GET') {
      sendJson(res, 200, { success: true, data: [...items.values()] });
      return;
    }

    if (method === 'POST') {
      let body: Record<string, unknown>;
      try {
        body = await readJsonBody(req);
      }
      catch {
        sendError(res, 400, 'VALIDATION_ERROR', 'Request body must be valid JSON.');
        return;
      }

      const name = typeof body.name === 'string' ? body.name.trim() : '';
      if (name.length < 2 || name.length > 120) {
        sendError(res, 400, 'VALIDATION_ERROR', 'Field name must be between 2 and 120 characters.');
        return;
      }

      const item: DemoItem = {
        id: randomUUID(),
        name,
        description: typeof body.description === 'string' ? body.description : undefined,
        createdAt: new Date().toISOString(),
      };
      items.set(item.id, item);
      sendJson(res, 201, { success: true, data: item });
      return;
    }
  }

  if (url.startsWith('/api/items/') && method === 'DELETE') {
    if (!isAuthorized(req)) {
      sendError(res, 401, 'UNAUTHORIZED', 'Missing or invalid Bearer token.');
      return;
    }

    const id = url.slice('/api/items/'.length);
    if (!items.delete(id)) {
      sendError(res, 404, 'NOT_FOUND', `Item ${id} not found.`);
      return;
    }

    sendJson(res, 200, { success: true });
    return;
  }

  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(htmlContent);
}

const server = createServer((req, res) => {
  void handleRequest(req, res);
});

server.listen(port, '127.0.0.1', () => {
  console.log(`Demo app server listening at http://127.0.0.1:${port}`);
});
