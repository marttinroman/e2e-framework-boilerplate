import { readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { resolve } from 'node:path';

const port = Number(process.env.DEMO_PORT ?? 4173);
const htmlPath = resolve(import.meta.dir, '../data/demo-app/index.html');
const htmlContent = readFileSync(htmlPath, 'utf-8');

const server = createServer((req, res) => {
  const url = req.url ?? '/';

  if (url === '/health' || url === '/api/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ success: true, status: 'ok' }));
    return;
  }

  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(htmlContent);
});

server.listen(port, '127.0.0.1', () => {
  console.log(`Demo app server listening at http://127.0.0.1:${port}`);
});
