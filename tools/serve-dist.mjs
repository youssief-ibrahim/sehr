/**
 * Serves the production build in dist/sehr/browser with an index.html
 * fallback so the Angular router's client-side routes resolve on reload.
 *
 *   npm run build && npm run serve:dist
 */
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../dist/sehr/browser/', import.meta.url));
const port = Number(process.env.PORT ?? 4300);

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
};

async function send(res, file) {
  const body = await readFile(file);
  res.writeHead(200, {
    'content-type': TYPES[extname(file)] ?? 'application/octet-stream',
    'cache-control': extname(file) === '.html' ? 'no-store' : 'public, max-age=3600',
  });
  res.end(body);
}

createServer(async (req, res) => {
  const url = new URL(req.url ?? '/', 'http://localhost');
  const path = normalize(decodeURIComponent(url.pathname)).replace(/^(\.\.[/\\])+/, '');
  const file = join(root, path);

  try {
    const info = await stat(file);
    if (info.isFile()) {
      await send(res, file);
      return;
    }
  } catch {
    // fall through to the app shell
  }

  try {
    await send(res, join(root, 'index.html'));
  } catch {
    res.writeHead(404, { 'content-type': 'text/plain' });
    res.end('Run "npm run build" first.');
  }
}).listen(port, () => {
  console.log(`SEHR is running at http://localhost:${port}`);
});
