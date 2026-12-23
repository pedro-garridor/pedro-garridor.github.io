import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const DIST = 'dist';
const REQUIRED_FILES = [
  '404.html',
  'favicon.svg',
  'favicon.ico',
  'icon-192.png',
  'apple-touch-icon.png',
];
const errors = [];

if (!existsSync(DIST)) {
  console.error('dist/ not found: run the build first');
  process.exit(1);
}

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });

for (const f of REQUIRED_FILES) {
  if (!existsSync(join(DIST, f))) errors.push(`missing file: dist/${f}`);
}

const pages = walk(DIST).filter((f) => f.endsWith('.html'));
if (pages.length === 0) errors.push('no HTML pages in dist/');

for (const file of pages) {
  const html = readFileSync(file, 'utf8');
  const fail = (msg) => errors.push(`${file}: ${msg}`);

  if (!/<html[^>]*\slang="en"/.test(html)) fail('missing lang="en"');
  if (!/<meta[^>]*name="viewport"/.test(html)) fail('missing viewport meta');

  const title = html.match(/<title>([^<]*)<\/title>/)?.[1].trim();
  if (!title) fail('empty or missing <title>');

  if (!/<link[^>]*rel="canonical"[^>]*href="https?:\/\//.test(html)) {
    fail('missing absolute canonical URL');
  }

  const h1Count = html.match(/<h1[\s>]/g)?.length ?? 0;
  if (h1Count !== 1) fail(`expected exactly one <h1>, found ${h1Count}`);

  if (/href="#"/.test(html)) fail('placeholder link href="#"');

  // Internal links and assets must exist in dist/
  for (const [, ref] of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    if (!ref.startsWith('/') || ref.startsWith('//')) continue;
    const path = decodeURIComponent(ref.split('#')[0].split('?')[0]);
    const candidates = [
      join(DIST, path),
      join(DIST, path, 'index.html'),
      join(DIST, `${path}.html`),
    ];
    const exists = candidates.some((c) => existsSync(c) && statSync(c).isFile());
    if (!exists) fail(`broken internal link: ${ref}`);
  }
}

if (errors.length > 0) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`${pages.length} pages OK`);