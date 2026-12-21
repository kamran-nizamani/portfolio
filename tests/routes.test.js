import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { featuredProjects, moreProjects } from '../src/data/portfolio.js';
import {
  notFoundMeta,
  resolvePageMeta,
  routeDefinitions,
  siteUrl,
} from '../src/data/routes.js';
import {
  buildRoutePages,
  renderRouteHtml,
} from '../scripts/build-route-pages.mjs';

const projectRoot = resolve(import.meta.dirname, '..');

test('route metadata covers each page and every existing project', () => {
  assert.equal(featuredProjects.length + moreProjects.length, 10);
  assert.equal(routeDefinitions.length, 21);
  const expected = [
    '/',
    '/research',
    '/experience',
    '/apply',
    '/resume',
    '/projects',
    '/open-source',
    '/about',
    '/skills',
    '/learning',
    '/contact',
    ...[...featuredProjects, ...moreProjects].map(
      (project) => `/projects/${project.id}`,
    ),
  ];
  assert.deepEqual(
    routeDefinitions.map((route) => route.path).sort(),
    expected.sort(),
  );
  for (const route of routeDefinitions) {
    assert.equal(resolvePageMeta(route.path), route);
    assert.equal(
      resolvePageMeta(`${route.path}/?from=portfolio#details`),
      route,
    );
    assert.equal(resolvePageMeta(route.path.toUpperCase()), route);
    assert.equal(new URL(route.canonical).origin, siteUrl);
    assert.ok(route.canonical.endsWith('/'));
    assert.ok(route.title.trim() && route.description.trim());
    assert.equal(route.robots, 'index, follow');
  }
  for (const path of [
    '/missing',
    '/projects/unknown',
    '/projects/scar-os',
    '/projects/agentiq/extra',
    null,
  ]) {
    assert.equal(resolvePageMeta(path), notFoundMeta);
  }
  assert.equal(notFoundMeta.robots, 'noindex, follow');
});

test('static route pages preserve Vite assets and provide correct deep-link metadata', async (context) => {
  const directory = await mkdtemp(resolve(tmpdir(), 'portfolio-routes-'));
  context.after(() => rm(directory, { recursive: true, force: true }));
  const sourceHtml = await readFile(resolve(projectRoot, 'index.html'), 'utf8');
  const assetScript =
    '<script type="module" crossorigin src="/assets/route-test.js"></script>';
  const template = sourceHtml.replace(
    /<script\b[^>]*src=["']\/src\/main\.tsx["'][^>]*>\s*<\/script>/,
    assetScript,
  );
  assert.ok(
    template.includes(assetScript),
    'Test the current HTML template with a Vite-style entry asset',
  );
  await writeFile(resolve(directory, 'index.html'), template);

  const result = await buildRoutePages(directory);
  assert.equal(result.routes, routeDefinitions.length);
  assert.equal(result.files.length, routeDefinitions.length + 1);
  for (const route of routeDefinitions) {
    const html = await readFile(
      resolve(directory, route.path.slice(1), 'index.html'),
      'utf8',
    );
    const title = route.title.replaceAll('&', '&amp;');
    const description = route.description.replaceAll('&', '&amp;');
    assert.ok(
      html.includes(assetScript),
      `${route.path} must preserve the root-relative asset`,
    );
    assert.ok(html.includes(`<title>${title}</title>`));
    assert.ok(
      html.includes(`<meta name="description" content="${description}" />`),
    );
    assert.ok(
      html.includes(`<link rel="canonical" href="${route.canonical}" />`),
    );
    assert.ok(
      html.includes(`<meta property="og:url" content="${route.canonical}" />`),
    );
    assert.ok(html.includes(`<meta property="og:title" content="${title}" />`));
    assert.ok(
      html.includes(
        `<meta property="og:description" content="${description}" />`,
      ),
    );
    assert.ok(
      html.includes(`<meta name="twitter:title" content="${title}" />`),
    );
    assert.ok(
      html.includes(
        `<meta name="twitter:description" content="${description}" />`,
      ),
    );
    assert.ok(html.includes('<meta name="robots" content="index, follow" />'));
    assert.equal(html.match(/<title>/g).length, 1);
    assert.ok(html.includes('<div id="root"></div>'));
    assert.ok(!html.includes('/src/main.tsx'));
  }
  const queryProject = featuredProjects.find((project) =>
    project.name.includes('&'),
  );
  const queryHtml = await readFile(
    resolve(directory, 'projects', queryProject.id, 'index.html'),
    'utf8',
  );
  assert.ok(queryHtml.includes(queryProject.name.replaceAll('&', '&amp;')));

  const notFoundHtml = await readFile(resolve(directory, '404.html'), 'utf8');
  assert.ok(
    notFoundHtml.includes('<title>Page not found — Kamran Khan</title>'),
  );
  assert.ok(
    notFoundHtml.includes('<meta name="robots" content="noindex, follow" />'),
  );
  assert.ok(notFoundHtml.includes(assetScript));
  const sitemap = await readFile(resolve(directory, 'sitemap.xml'), 'utf8');
  assert.equal(sitemap.match(/<loc>/g).length, routeDefinitions.length);
  for (const route of routeDefinitions)
    assert.ok(sitemap.includes(`<loc>${route.canonical}</loc>`));
  assert.ok(!sitemap.includes('/404.html'));
  assert.ok(!sitemap.includes('/projects/scar-os/'));

  // Running the post-build step twice must not duplicate metadata or change paths.
  const projectsBefore = await readFile(
    resolve(directory, 'projects', 'index.html'),
    'utf8',
  );
  await buildRoutePages(directory);
  assert.equal(
    await readFile(resolve(directory, 'projects', 'index.html'), 'utf8'),
    projectsBefore,
  );
});

test('route generation fails clearly if the build template loses required metadata', async () => {
  const template = await readFile(resolve(projectRoot, 'index.html'), 'utf8');
  assert.throws(
    () =>
      renderRouteHtml(
        template.replace(/<link rel="canonical"[^>]*>/, ''),
        resolvePageMeta('/projects'),
      ),
    /Expected exactly one canonical link/,
  );
});
