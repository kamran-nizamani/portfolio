import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { notFoundMeta, routeDefinitions } from '../src/data/routes.js';

const projectRoot = resolve(import.meta.dirname, '..');

function escapeHtml(value) {
  return value.replace(
    /[&<>"']/g,
    (character) =>
      ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
      })[character],
  );
}

function tagPattern(tag, attribute, value) {
  return new RegExp(
    `<${tag}\\b(?=[^>]*\\b${attribute}\\s*=\\s*["']${value}["'])[^>]*>`,
    'gi',
  );
}

function replaceOne(html, pattern, replacement, label) {
  assert.equal(
    [...html.matchAll(pattern)].length,
    1,
    `Expected exactly one ${label} in the Vite HTML template`,
  );
  return html.replace(pattern, () => replacement);
}

export function renderRouteHtml(template, meta) {
  let html = replaceOne(
    template,
    /<title\b[^>]*>[\s\S]*?<\/title>/gi,
    `<title>${escapeHtml(meta.title)}</title>`,
    'document title',
  );
  html = replaceOne(
    html,
    tagPattern('link', 'rel', 'canonical'),
    `<link rel="canonical" href="${escapeHtml(meta.canonical)}" />`,
    'canonical link',
  );
  for (const [attribute, name, content] of [
    ['name', 'description', meta.description],
    ['property', 'og:title', meta.title],
    ['property', 'og:description', meta.description],
    ['property', 'og:url', meta.canonical],
    ['name', 'twitter:title', meta.title],
    ['name', 'twitter:description', meta.description],
  ]) {
    html = replaceOne(
      html,
      tagPattern('meta', attribute, name),
      `<meta ${attribute}="${name}" content="${escapeHtml(content)}" />`,
      `${name} metadata`,
    );
  }
  const robotsPattern = tagPattern('meta', 'name', 'robots');
  const robotsTag = `<meta name="robots" content="${meta.robots}" />`;
  if (html.match(robotsPattern)) {
    html = replaceOne(html, robotsPattern, robotsTag, 'robots metadata');
  } else {
    html = replaceOne(
      html,
      /<\/head>/gi,
      `  ${robotsTag}\n</head>`,
      'head closing tag',
    );
  }
  return html;
}

export async function buildRoutePages(
  outputDirectory = resolve(projectRoot, 'dist'),
) {
  const outputRoot = resolve(outputDirectory);
  const template = await readFile(resolve(outputRoot, 'index.html'), 'utf8');
  assert.match(
    template,
    /<script\b[^>]*\bsrc=["']\/assets\//i,
    'Run Vite build with base "/" before generating route entry pages',
  );
  assert.equal(
    new Set(routeDefinitions.map((route) => route.path)).size,
    routeDefinitions.length,
    'Static route paths must be unique',
  );

  const files = [];
  for (const route of routeDefinitions) {
    assert.match(route.path, /^\/(?:[a-z0-9-]+(?:\/[a-z0-9-]+)*)?$/);
    const file = resolve(outputRoot, route.path.slice(1), 'index.html');
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, renderRouteHtml(template, route), 'utf8');
    files.push(file);
  }
  const notFoundFile = resolve(outputRoot, '404.html');
  await writeFile(
    notFoundFile,
    renderRouteHtml(template, notFoundMeta),
    'utf8',
  );
  files.push(notFoundFile);

  // The source sitemap contained only the homepage. Keep the built sitemap in
  // sync with the real routes, without invented modification dates or priorities.
  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...routeDefinitions.map(
      (route) => `  <url><loc>${escapeHtml(route.canonical)}</loc></url>`,
    ),
    '</urlset>',
    '',
  ].join('\n');
  await writeFile(resolve(outputRoot, 'sitemap.xml'), sitemap, 'utf8');
  return { routes: routeDefinitions.length, files };
}

/** Precache only the shell and the home scene, never the entire project gallery. */
export async function buildWorker(outputRoot = resolve(projectRoot, 'dist')) {
  const assets = (await readdir(resolve(outputRoot, 'assets')))
    .filter(file => /\.(css|js)$/.test(file))
    .sort()
    .map(file => '/assets/' + file);
  const files = [
    '/index.html', '/manifest.webmanifest', '/favicon.svg',
    '/icons/k-180.png', '/icons/k-192.png', '/icons/k-512.png',
    '/fonts/SpaceGrotesk.ttf', '/fonts/Manrope.ttf', '/vendor/gsap.min.js',
    '/ind-sky.webp', '/ind-skiff.webp', '/profile.png', ...assets,
  ];
  const worker = await readFile(resolve(projectRoot, 'scripts/portfolio-worker.js'), 'utf8');
  const digest = createHash('sha256').update(worker);
  for (const file of files) {
    digest.update(file).update(await readFile(resolve(outputRoot, file.slice(1))));
  }
  const version = digest.digest('hex').slice(0, 16);
  await writeFile(resolve(outputRoot, 'sw.js'),
    worker.replace('__VERSION__', version).replace("['__FILES__']", JSON.stringify(files)),
    'utf8');
}

if (
  process.argv[1] &&
  pathToFileURL(resolve(process.argv[1])).href === import.meta.url
) {
  const result = await buildRoutePages();
  await buildWorker();
  console.log(
    `Generated ${result.routes} route entry pages, 404.html, and sitemap.xml.`,
  );
}
