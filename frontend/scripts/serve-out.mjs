// Serve the static export (out/) the way Hostinger's Apache does, for local
// testing: `node scripts/serve-out.mjs [dir] [port]`.
//
// - /path      -> 301 to /path/ when out/path/index.html exists
// - /path/     -> out/path/index.html
// - missing    -> out/404.html with status 404
// - gzip for text responses
// - response headers copied from the top-level `Header ... set` lines in
//   public/.htaccess, so the CSP and other security headers can be tested
//   before deploying.
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { join, extname, normalize, dirname } from 'node:path';
import { gzipSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = process.argv[2] ? normalize(process.argv[2]) : join(here, '..', 'out');
const port = Number(process.argv[3] || 4310);

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
};

// Top-level "Header [always] set Name "value"" lines (not inside <FilesMatch>).
function headersFromHtaccess() {
  const file = join(here, '..', 'public', '.htaccess');
  if (!existsSync(file)) return {};
  const out = {};
  let depth = 0;
  for (const raw of readFileSync(file, 'utf8').split(/\r?\n/)) {
    const line = raw.trim();
    if (/^<FilesMatch/i.test(line)) depth++;
    else if (/^<\/FilesMatch/i.test(line)) depth--;
    else if (depth === 0) {
      const m = line.match(/^Header\s+(?:always\s+)?set\s+([\w-]+)\s+"(.*)"\s*(?:env=\S+)?$/i);
      if (m) out[m[1]] = m[2].replace(/\\"/g, '"');
    }
  }
  return out;
}

const extraHeaders = headersFromHtaccess();

function send(res, status, file, reqHeaders) {
  const ext = extname(file);
  let body = readFileSync(file);
  const headers = { 'Content-Type': TYPES[ext] || 'application/octet-stream', ...extraHeaders };
  if (/^(text|application\/(json|xml)|image\/svg)/.test(headers['Content-Type']) && /gzip/.test(reqHeaders['accept-encoding'] || '')) {
    body = gzipSync(body);
    headers['Content-Encoding'] = 'gzip';
  }
  if (ext === '.html') headers['Cache-Control'] = 'no-cache';
  else if (file.includes(`${join('_next', 'static')}`)) headers['Cache-Control'] = 'public, max-age=31536000, immutable';
  res.writeHead(status, headers);
  res.end(body);
}

createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  const path = decodeURIComponent(url.pathname);
  const target = normalize(join(root, path));
  if (!target.startsWith(root)) { res.writeHead(400); return res.end(); }

  // Old template pages, as in .htaccess.
  if (/^\/(classes|events)\/?$/.test(path)) {
    res.writeHead(301, { Location: '/features/' });
    return res.end();
  }

  // Agents asking for Markdown get the Markdown homepage, as in .htaccess.
  if ((path === '/' || path === '/index.html') && /text\/markdown/i.test(req.headers.accept || '')) {
    return send(res, 200, join(root, 'index.md'), req.headers);
  }
  if (existsSync(target) && statSync(target).isFile()) return send(res, 200, target, req.headers);
  if (existsSync(join(target, 'index.html'))) {
    if (!path.endsWith('/')) {
      res.writeHead(301, { Location: path + '/' + url.search });
      return res.end();
    }
    return send(res, 200, join(target, 'index.html'), req.headers);
  }
  const notFound = join(root, '404.html');
  if (existsSync(notFound)) return send(res, 404, notFound, req.headers);
  res.writeHead(404);
  res.end('Not found');
}).listen(port, () => console.log(`Serving ${root} on http://localhost:${port}`));
