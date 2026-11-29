#!/usr/bin/env node
/**
 * Static file server for the Samran One mockups.
 *
 * Zero dependencies (Node >= 18). Serves only the folders listed in
 * PUBLIC_DIRS; everything else in the repo (.git, docs, dotfiles) is never
 * exposed.
 *
 * Env:
 *   PORT  port to listen on (default 3000; Render sets this automatically)
 *   HOST  interface to bind (default 127.0.0.1 locally, 0.0.0.0 on Render)
 */
'use strict';

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = __dirname;
const PUBLIC_DIRS = ['mockups', 'public', 'vars'];
const DEFAULT_PAGE = '/mockups/v1.1/index.html';

const PORT = Number.parseInt(process.env.PORT, 10) || 3000;
const HOST = process.env.HOST || (process.env.RENDER ? '0.0.0.0' : '127.0.0.1');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
};

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'SAMEORIGIN', // mobile.html embeds pages in same-origin iframes
  'Referrer-Policy': 'strict-origin-when-cross-origin',
};

function log(level, message) {
  const line = `${new Date().toISOString()} ${level.toUpperCase()} ${message}`;
  (level === 'error' ? console.error : console.log)(line);
}

function sendText(res, status, body, extraHeaders = {}) {
  res.writeHead(status, {
    ...SECURITY_HEADERS,
    'Content-Type': 'text/plain; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    ...extraHeaders,
  });
  res.end(body);
}

/**
 * Map a URL path to an absolute file path inside an allowed folder.
 * Returns null for anything outside PUBLIC_DIRS, dotfiles or traversal attempts.
 */
function resolveSafePath(urlPath) {
  let decoded;
  try {
    decoded = decodeURIComponent(urlPath);
  } catch {
    return null; // malformed percent-encoding
  }
  if (decoded.includes('\0')) return null;

  const absolute = path.resolve(ROOT, '.' + path.posix.normalize(decoded));
  const relative = path.relative(ROOT, absolute);
  if (!relative || relative.startsWith('..') || path.isAbsolute(relative)) return null;

  const segments = relative.split(path.sep);
  if (!PUBLIC_DIRS.includes(segments[0])) return null;
  if (segments.some((s) => s.startsWith('.'))) return null; // .DS_Store, .git, etc.

  return absolute;
}

async function handle(req, res) {
  const started = Date.now();
  res.on('finish', () => {
    log('info', `${req.method} ${req.url} ${res.statusCode} ${Date.now() - started}ms`);
  });

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return sendText(res, 405, 'Method Not Allowed\n', { Allow: 'GET, HEAD' });
  }

  const { pathname } = new URL(req.url, 'http://localhost');

  if (pathname === '/healthz') return sendText(res, 200, 'ok\n');
  if (pathname === '/' || pathname === '/mockups' || pathname === '/mockups/') {
    res.writeHead(302, { ...SECURITY_HEADERS, Location: DEFAULT_PAGE });
    return res.end();
  }

  let filePath = resolveSafePath(pathname);
  if (!filePath) return sendText(res, 404, 'Not Found\n');

  try {
    let stat = await fs.promises.stat(filePath);
    if (stat.isDirectory()) {
      // Redirect /dir to /dir/ so relative links inside index.html resolve.
      if (!pathname.endsWith('/')) {
        res.writeHead(301, { ...SECURITY_HEADERS, Location: pathname + '/' });
        return res.end();
      }
      filePath = path.join(filePath, 'index.html');
      stat = await fs.promises.stat(filePath);
    }
    if (!stat.isFile()) return sendText(res, 404, 'Not Found\n');

    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      ...SECURITY_HEADERS,
      'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
      'Content-Length': stat.size,
      'Last-Modified': stat.mtime.toUTCString(),
      'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=3600',
    });
    if (req.method === 'HEAD') return res.end();

    fs.createReadStream(filePath)
      .on('error', (err) => {
        log('error', `stream failed for ${pathname}: ${err.message}`);
        res.destroy(err);
      })
      .pipe(res);
  } catch (err) {
    if (err.code === 'ENOENT' || err.code === 'ENOTDIR') return sendText(res, 404, 'Not Found\n');
    log('error', `${req.method} ${pathname}: ${err.stack || err.message}`);
    if (!res.headersSent) sendText(res, 500, 'Internal Server Error\n');
    else res.destroy(err);
  }
}

const server = http.createServer((req, res) => {
  handle(req, res).catch((err) => {
    log('error', `unhandled: ${err.stack || err.message}`);
    if (!res.headersSent) sendText(res, 500, 'Internal Server Error\n');
  });
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    log('error', `port ${PORT} is already in use. Try: PORT=${PORT + 1} npm start`);
  } else {
    log('error', `server error: ${err.message}`);
  }
  process.exit(1);
});

server.listen(PORT, HOST, () => {
  const shownHost = HOST === '0.0.0.0' ? 'localhost' : HOST;
  log('info', `Serving mockups at http://${shownHost}:${PORT}${DEFAULT_PAGE}`);
});

function shutdown(signal) {
  log('info', `${signal} received, shutting down`);
  server.close(() => process.exit(0));
  setTimeout(() => process.exit(1), 5000).unref();
}
process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
