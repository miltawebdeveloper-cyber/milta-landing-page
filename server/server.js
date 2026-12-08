/**
 * Milta landing page server.
 *
 * Serves the built site (dist/) and the estimate form's endpoint, POST /api/contact, which
 * checks each enquiry and emails it to the Milta team through Brevo (server/contact.js, the
 * same handler the Vercel function api/contact.js uses).
 *
 * Node 18 or newer, nothing to install:
 *   npm run build    makes dist/
 *   npm start        http://localhost:3000
 *
 * Settings come from environment variables, or from a .env file in the project folder
 * (kept out of git; see .env.example). The Brevo key stays on this server: the browser
 * only ever talks to /api/contact.
 */
import http from 'node:http';
import { createReadStream, existsSync, readFileSync, statSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { dirname, extname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import { processContact } from './contact.js';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');

/* ---------- Settings ------------------------------------------------------------------ */

/** Reads KEY=value lines from .env. A variable already set in the environment wins. */
function loadEnvFile(file) {
  if (!existsSync(file)) return;
  for (const line of readFileSync(file, 'utf8').split(/\r?\n/)) {
    if (/^\s*(#|$)/.test(line)) continue;
    const m = line.match(/^\s*(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/);
    if (!m) continue;
    let value = m[2];
    if (/^(['"]).*\1$/.test(value)) value = value.slice(1, -1);
    if (process.env[m[1]] === undefined) process.env[m[1]] = value;
  }
}
loadEnvFile(join(ROOT, '.env'));

const env = process.env;
const PORT = Number(env.PORT || 3000);
const HOST = env.HOST || '0.0.0.0';
// Behind nginx, Apache or a hosting platform, the visitor's address comes in X-Forwarded-For.
const TRUST_PROXY = /^(1|true|yes)$/i.test(env.TRUST_PROXY || '');

/* ---------- Small helpers -------------------------------------------------------------- */

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'SAMEORIGIN',
};

function sendJson(res, status, body) {
  res.writeHead(status, {
    ...SECURITY_HEADERS,
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  res.end(JSON.stringify(body));
}

function sendText(res, status, text, extra = {}) {
  res.writeHead(status, { ...SECURITY_HEADERS, 'Content-Type': 'text/plain; charset=utf-8', ...extra });
  res.end(text);
}

function clientIp(req) {
  if (TRUST_PROXY) {
    const forwarded = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
    if (forwarded) return forwarded;
  }
  return req.socket.remoteAddress || 'unknown';
}

function readJson(req, limitBytes = 100 * 1024) {
  return new Promise((resolveBody, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > limitBytes) {
        reject(new Error('Request body too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        resolveBody(JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}'));
      } catch {
        reject(new Error('Invalid JSON'));
      }
    });
    req.on('error', reject);
  });
}

/* ---------- The form: POST /api/contact ------------------------------------------------ */
// The checks, the spam limit and the Brevo email are in server/contact.js, shared with the
// Vercel function (api/contact.js).

async function handleContact(req, res) {
  let body;
  try {
    body = await readJson(req);
  } catch (err) {
    return sendJson(res, 400, { error: err.message });
  }
  const reply = await processContact(body, clientIp(req));
  return sendJson(res, reply.status, reply.body);
}

/* ---------- The site: files from dist/ ------------------------------------------------- */

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.gif': 'image/gif',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
};
const COMPRESSIBLE = new Set(['.html', '.js', '.css', '.json', '.webmanifest', '.txt', '.xml', '.svg', '.ico']);
const gzipped = new Map(); // file -> { mtimeMs, body }

function cacheControl(pathname, ext) {
  if (ext === '.html') return 'no-cache'; // always check for a new upload
  if (/^\/assets\/.+-[A-Za-z0-9_-]{8,}\.[a-z0-9]+$/.test(pathname)) return 'public, max-age=31536000, immutable';
  return 'public, max-age=86400';
}

async function serveStatic(req, res, pathname) {
  let rel;
  try {
    rel = decodeURIComponent(pathname);
  } catch {
    return sendText(res, 400, 'Bad request');
  }
  if (rel.endsWith('/')) rel += 'index.html';
  const segments = rel.split('/').filter(Boolean);
  // No hidden files, no "..", no backslashes or null bytes: only what is inside dist/.
  if (segments.some((s) => s.startsWith('.') || /[\\\0:]/.test(s))) return sendText(res, 404, 'Not found');
  const file = join(DIST, ...segments);
  if (!file.startsWith(DIST + sep)) return sendText(res, 404, 'Not found');

  let stat;
  try {
    stat = statSync(file);
  } catch {
    return sendText(res, 404, 'Not found');
  }
  if (!stat.isFile()) return sendText(res, 404, 'Not found');

  const ext = extname(file).toLowerCase();
  const headers = {
    ...SECURITY_HEADERS,
    'Content-Type': TYPES[ext] || 'application/octet-stream',
    'Cache-Control': cacheControl(`/${segments.join('/')}`, ext),
    'Last-Modified': stat.mtime.toUTCString(),
  };

  if (COMPRESSIBLE.has(ext)) {
    headers.Vary = 'Accept-Encoding';
    if (/\bgzip\b/.test(String(req.headers['accept-encoding'] || ''))) {
      let entry = gzipped.get(file);
      if (!entry || entry.mtimeMs !== stat.mtimeMs) {
        entry = { mtimeMs: stat.mtimeMs, body: gzipSync(await readFile(file)) };
        gzipped.set(file, entry);
      }
      res.writeHead(200, { ...headers, 'Content-Encoding': 'gzip', 'Content-Length': entry.body.length });
      return res.end(req.method === 'HEAD' ? undefined : entry.body);
    }
  }

  res.writeHead(200, { ...headers, 'Content-Length': stat.size });
  if (req.method === 'HEAD') return res.end();
  createReadStream(file).pipe(res);
}

/* ---------- Server --------------------------------------------------------------------- */

const server = http.createServer(async (req, res) => {
  try {
    const { pathname } = new URL(req.url, 'http://localhost');

    if (pathname === '/api/contact') {
      if (req.method !== 'POST') return sendText(res, 405, 'Method not allowed', { Allow: 'POST' });
      return await handleContact(req, res);
    }
    if (req.method === 'GET' || req.method === 'HEAD') return await serveStatic(req, res, pathname);
    return sendText(res, 405, 'Method not allowed', { Allow: 'GET, HEAD' });
  } catch (err) {
    console.error('Server error:', err);
    if (!res.headersSent) sendText(res, 500, 'Server error');
    else res.destroy();
  }
});

server.listen(PORT, HOST, () => {
  console.log(`Milta landing page: http://localhost:${PORT}`);
  if (!existsSync(join(DIST, 'index.html'))) console.warn('dist/ is missing: run "npm run build" first.');
  if (!env.BREVO_API_KEY || !env.BREVO_CONTACT_TO_EMAILS) {
    console.warn('BREVO_API_KEY or BREVO_CONTACT_TO_EMAILS is not set: the form will answer with an error.');
  }
});
