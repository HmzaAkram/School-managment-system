// SEO and link checks over the built site (out/). Runs after every build
// (npm "postbuild") and on its own with `npm run check`.
//
// Errors fail the build; warnings are printed only.
// Checked on every public page (everything outside the login and portals):
//   - exactly one <h1>
//   - <title> and meta description present, unique, sensible length
//   - canonical URL present and equal to the page's own URL
//   - Open Graph / Twitter tags and a share image
//   - every JSON-LD block parses and has the fields Google needs for its type
//   - images have alt text
//   - internal links and assets point at files that exist
//   - no href="#" and no vague link text ("learn more", "click here")
//   - content isn't hidden until JavaScript runs (inline opacity:0)
//   - the page is listed in sitemap.xml
import { readdirSync, statSync, existsSync, readFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const OUT = 'out';
const SITE = 'https://skoolms.com';
const PRIVATE = /^(login|admin-dashboard|teacher-dashboard|student-dashboard|super-admin-dashboard)\//;
const LIMITS = { title: [20, 65], description: [70, 170] };
const VAGUE = /^(learn more|read more|click here|here|more|go|start|continue|this)$/i;

if (!existsSync(OUT)) {
  console.error('check-site: out/ not found. Run `npm run build` first.');
  process.exit(1);
}

const errors = [];
const warnings = [];
const err = (page, msg) => errors.push(`/${page}  ${msg}`);
const warn = (page, msg) => warnings.push(`/${page}  ${msg}`);

function htmlPages(dir) {
  const found = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) {
      if (name === '_next' || name.startsWith('__next')) continue;
      found.push(...htmlPages(p));
    } else if (name === 'index.html') {
      found.push(relative(OUT, p).split(sep).join('/').replace(/index\.html$/, ''));
    }
  }
  return found;
}

const decode = (s) => s.replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const textOf = (html) => decode(html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim());
const attr = (tag, name) => {
  const m = tag.match(new RegExp(`\\s${name}="([^"]*)"`, 'i'));
  return m ? decode(m[1]) : null;
};
const meta = (html, key, by = 'name') => {
  const re = new RegExp(`<meta[^>]*${by}="${key}"[^>]*>`, 'i');
  const tag = html.match(re);
  return tag ? attr(tag[0], 'content') : null;
};

// Does a site path resolve to a built file (directly or via the trailing-slash redirect)?
function resolves(path) {
  const clean = decodeURIComponent(path.split('#')[0].split('?')[0]);
  if (clean === '' || clean === '/') return existsSync(join(OUT, 'index.html'));
  if (/^\/(classes|events)\/?$/.test(clean)) return true; // 301 in .htaccess
  const p = join(OUT, clean);
  if (clean.endsWith('/')) return existsSync(join(p, 'index.html'));
  return (existsSync(p) && statSync(p).isFile()) || existsSync(join(p, 'index.html'));
}

const sitemap = existsSync(join(OUT, 'sitemap.xml')) ? readFileSync(join(OUT, 'sitemap.xml'), 'utf8') : '';
const inSitemap = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));
if (!sitemap) errors.push('sitemap.xml is missing');

const titles = new Map();
const descriptions = new Map();
const pages = htmlPages(OUT).filter((p) => !PRIVATE.test(p) && p !== '404/' && p !== '_not-found/');

const REQUIRED = {
  Organization: ['name', 'url'],
  WebSite: ['name', 'url'],
  SoftwareApplication: ['name', 'applicationCategory', 'operatingSystem'],
  Article: ['headline', 'datePublished', 'author', 'publisher', 'image'],
  FAQPage: ['mainEntity'],
  BreadcrumbList: ['itemListElement'],
};

function checkJsonLd(page, node) {
  if (Array.isArray(node)) return node.forEach((n) => checkJsonLd(page, n));
  if (!node || typeof node !== 'object') return;
  if (node['@graph']) return checkJsonLd(page, node['@graph']);
  const type = node['@type'];
  for (const field of REQUIRED[type] ?? []) {
    if (node[field] === undefined || node[field] === '' || (Array.isArray(node[field]) && !node[field].length)) {
      err(page, `JSON-LD ${type} is missing "${field}"`);
    }
  }
  if (type === 'FAQPage') {
    for (const q of node.mainEntity ?? []) {
      if (q['@type'] !== 'Question' || !q.name || !q.acceptedAnswer?.text) err(page, 'JSON-LD FAQPage has an incomplete Question');
    }
  }
  if (type === 'BreadcrumbList') {
    node.itemListElement.forEach((item, i) => {
      if (item.position !== i + 1 || !item.name || !item.item?.startsWith(SITE)) err(page, `JSON-LD BreadcrumbList item ${i + 1} is invalid`);
    });
  }
}

for (const page of pages) {
  const html = readFileSync(join(OUT, page, 'index.html'), 'utf8');
  const url = `${SITE}/${page}`;
  const head = html.split('</head>')[0];
  const body = html.slice(head.length);

  // Headings
  const h1s = body.match(/<h1[\s>]/g) ?? [];
  if (h1s.length !== 1) err(page, `has ${h1s.length} <h1> elements (expected 1)`);

  // Title and description
  const title = decode(head.match(/<title>([^<]*)<\/title>/)?.[1] ?? '');
  const description = meta(head, 'description');
  if (!title) err(page, 'missing <title>');
  else {
    if (title.length < LIMITS.title[0] || title.length > LIMITS.title[1]) warn(page, `title is ${title.length} characters: "${title}"`);
    if (titles.has(title)) err(page, `duplicate title (also on /${titles.get(title)})`);
    titles.set(title, page);
  }
  if (!description) err(page, 'missing meta description');
  else {
    if (description.length < LIMITS.description[0] || description.length > LIMITS.description[1]) warn(page, `description is ${description.length} characters`);
    if (descriptions.has(description)) err(page, `duplicate description (also on /${descriptions.get(description)})`);
    descriptions.set(description, page);
  }

  // Canonical and social tags
  const canonical = head.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if (!canonical) err(page, 'missing canonical link');
  else if (canonical !== url) err(page, `canonical is ${canonical}, expected ${url}`);
  if (!meta(head, 'og:title', 'property')) err(page, 'missing og:title');
  if (!meta(head, 'og:image', 'property')) err(page, 'missing og:image');
  if (!meta(head, 'twitter:card')) err(page, 'missing twitter:card');
  if (/<meta name="robots" content="[^"]*noindex/i.test(head)) warn(page, 'is noindex');
  else if (!inSitemap.has(url)) err(page, 'is not in sitemap.xml');

  // Structured data
  for (const m of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try {
      checkJsonLd(page, JSON.parse(m[1]));
    } catch (e) {
      err(page, `JSON-LD does not parse: ${e.message}`);
    }
  }

  // Images
  for (const img of body.match(/<img\b[^>]*>/g) ?? []) {
    if (attr(img, 'alt') === null && attr(img, 'aria-hidden') !== 'true') err(page, `image without alt: ${img.slice(0, 80)}`);
    const src = attr(img, 'src');
    if (src?.startsWith('/') && !src.startsWith('//') && !resolves(src)) err(page, `missing image ${src}`);
  }

  // Links
  for (const m of body.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)) {
    const tag = `<a${m[1]}>`;
    const href = attr(tag, 'href');
    const label = attr(tag, 'aria-label') || textOf(m[2]);
    if (href === null) continue;
    if (href === '#' || href === '') err(page, `link to "#": "${label}"`);
    else if (href.startsWith('/') && !href.startsWith('//') && !resolves(href)) err(page, `broken link ${href} ("${label}")`);
    if (VAGUE.test(label)) err(page, `vague link text "${label}" -> ${href}`);
    if (!label && !/<(img|svg)\b/.test(m[2])) err(page, `link without text -> ${href}`);
  }

  // Assets referenced from the head (CSS, preloads, icons)
  for (const m of head.matchAll(/<(?:link|script)\b[^>]*(?:href|src)="(\/[^"/][^"]*)"/g)) {
    if (!resolves(m[1])) err(page, `missing asset ${m[1]}`);
  }

  // Content that only appears once JavaScript runs
  const hidden = (body.match(/style="[^"]*opacity:0[;"]/g) ?? []).length;
  if (hidden) warn(page, `${hidden} element(s) start at opacity:0 and need JavaScript to appear`);
}

for (const w of warnings) console.warn(`  warn  ${w}`);
for (const e of errors) console.error(`  ERROR ${e}`);
console.log(`check-site: ${pages.length} public pages, ${errors.length} errors, ${warnings.length} warnings`);
process.exit(errors.length ? 1 : 0);
