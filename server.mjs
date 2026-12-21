#!/usr/bin/env node
/**
 * Lightweight zero-dependency local server for Ring Foundry Studio.
 * Serves the built static bundle from ./dist and optionally preloads
 * any .stl files passed on the command line:
 *
 *   node server.mjs ~/Downloads/ring1.stl ~/Downloads/ring2.stl
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.join(__dirname, 'dist');
const PORT = Number(process.env.PORT || 4173);
const HOST = process.env.HOST || '127.0.0.1';

// Collect any CLI .stl file paths passed by the user
const preloadedFiles = process.argv
  .slice(2)
  .map((p) => path.resolve(p))
  .filter((p) => fs.existsSync(p) && fs.statSync(p).isFile() && p.toLowerCase().endsWith('.stl'))
  .map((fullPath, index) => ({
    index,
    name: path.basename(fullPath),
    fullPath,
  }));

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.stl': 'application/octet-stream',
  '.wasm': 'application/wasm',
};

function streamFileSafe(filePath, res, headers) {
  const stream = fs.createReadStream(filePath);
  stream.on('open', () => {
    res.writeHead(200, headers);
    stream.pipe(res);
  });
  stream.on('error', (err) => {
    if (res.headersSent) {
      res.destroy(err);
      return;
    }
    const status = err && err.code === 'ENOENT' ? 404 : 500;
    res.writeHead(status, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(status === 404 ? 'Not found' : 'Internal server error');
  });
}

const server = http.createServer((req, res) => {
  const rawPath = (req.url || '/').split('?')[0];
  let urlPath;
  try {
    urlPath = decodeURIComponent(rawPath);
  } catch {
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Bad Request');
    return;
  }

  // API: list CLI-preloaded STL files
  if (urlPath === '/api/preloaded') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(preloadedFiles.map(({ index, name }) => ({ index, name }))));
    return;
  }

  // API: stream a specific CLI-preloaded STL file
  const match = urlPath.match(/^\/api\/preloaded\/(\d+)$/);
  if (match) {
    const idx = Number(match[1]);
    const entry = preloadedFiles[idx];
    if (!entry) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    streamFileSafe(entry.fullPath, res, {
      'Content-Type': 'application/octet-stream',
      'Content-Disposition': `inline; filename="${entry.name.replace(/"/g, '')}"`,
    });
    return;
  }

  // Redirect /dev (without trailing slash) to /dev/ so relative ./assets/ paths resolve cleanly
  if (urlPath === '/dev') {
    res.writeHead(301, { Location: '/dev/' });
    res.end();
    return;
  }

  // Serve static files from dist/ (supports both / Stable and /dev/ Developer Mode)
  const relPath = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '');
  let resolved = path.resolve(DIST_DIR, relPath);
  if (resolved !== DIST_DIR && !resolved.startsWith(DIST_DIR + path.sep)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  if (fs.existsSync(resolved) && fs.statSync(resolved).isDirectory()) {
    resolved = path.join(resolved, 'index.html');
  }

  if (!fs.existsSync(resolved) || fs.statSync(resolved).isDirectory()) {
    res.writeHead(404);
    res.end('Not found');
    return;
  }

  const ext = path.extname(resolved).toLowerCase();
  const headers = { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' };
  if (ext === '.html') {
    headers['Cache-Control'] = 'no-cache, no-store, must-revalidate';
  }
  streamFileSafe(resolved, res, headers);
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`\n  Port ${PORT} is already in use. Try another port, e.g.:`);
    console.error(`    Windows (cmd):        set PORT=4174 && node server.mjs`);
    console.error(`    Windows (PowerShell): $env:PORT=4174; node server.mjs`);
    console.error(`    Linux / macOS:        PORT=4174 node server.mjs\n`);
    process.exit(1);
  }
  throw err;
});

server.listen(PORT, HOST, () => {
  const url = `http://${HOST}:${PORT}`;
  console.log(`\n  Ring Foundry Studio running at: ${url}`);
  if (preloadedFiles.length > 0) {
    console.log(`  Preloaded ${preloadedFiles.length} STL file(s):`);
    for (const f of preloadedFiles) {
      console.log(`    - ${f.name}`);
    }
  }
  console.log(`  Press Ctrl+C to stop.\n`);
});
