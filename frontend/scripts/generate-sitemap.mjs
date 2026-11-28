// Runs after `next build` (npm "postbuild").
// Builds out/sitemap.xml from the pages that were actually exported, so a new
// page can't be forgotten. Private and utility pages are left out.
import { readdirSync, statSync, existsSync, writeFileSync, readFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const OUT = 'out';
const SITE = 'https://skoolms.com';

// Not for search engines: logins, school portals, internal detail views, errors.
const EXCLUDE = [
  /^login\//,
  /^(admin|teacher|student|super-admin)-dashboard\//,
  /^404\//,
  /^_not-found\//,
  /^_next\//,
];

if (!existsSync(OUT)) process.exit(0);

function pages(dir) {
  const found = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) {
      if (name.startsWith('_next') || name.startsWith('__next')) continue;
      found.push(...pages(p));
    } else if (name === 'index.html') {
      found.push(p);
    }
  }
  return found;
}

const today = new Date().toISOString().slice(0, 10);
const urls = pages(OUT)
  .map((file) => {
    const rel = relative(OUT, file).split(sep).join('/').replace(/index\.html$/, '');
    return rel;
  })
  .filter((rel) => !EXCLUDE.some((re) => re.test(rel)))
  .filter((rel) => {
    // Respect <meta name="robots" content="noindex"> on the page itself.
    const html = readFileSync(join(OUT, rel, 'index.html'), 'utf8');
    return !/<meta name="robots" content="[^"]*noindex/i.test(html);
  })
  .sort((a, b) => (a === '' ? -1 : b === '' ? 1 : a.localeCompare(b)));

const body = urls
  .map((rel) => `  <url><loc>${SITE}/${rel}</loc><lastmod>${today}</lastmod></url>`)
  .join('\n');

writeFileSync(
  join(OUT, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`,
);
console.log(`generate-sitemap: ${urls.length} URLs`);
