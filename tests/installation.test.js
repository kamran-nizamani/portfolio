import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { runInNewContext } from 'node:vm';

const read = path => readFile(new URL('../' + path, import.meta.url));
const manifest = JSON.parse(await read('public/manifest.webmanifest'));

test('portfolio launches at the site root as a standalone app', async () => {
  const html = (await read('index.html')).toString();
  assert.match(html, /rel="manifest" href="\/manifest.webmanifest"/);
  assert.match(html, /rel="apple-touch-icon" sizes="180x180" href="\/icons\/k-180.png"/);
  assert.equal(manifest.id, '/');
  assert.equal(manifest.start_url, '/');
  assert.equal(manifest.scope, '/');
  assert.equal(manifest.display, 'standalone');
  assert.equal(manifest.short_name, 'Kamran Khan');
});

test('K icons have the declared Android and Apple PNG sizes', async () => {
  for (const size of [180, 192, 512]) {
    const src = '/icons/k-' + size + '.png';
    if (size !== 180) {
      const icon = manifest.icons.find(icon => icon.src === src);
      assert.equal(icon.sizes, size + 'x' + size);
      assert.equal(icon.type, 'image/png');
      assert.match(icon.purpose, /maskable/);
    }
    const png = await read('public' + src);
    assert.equal(png.toString('ascii', 1, 4), 'PNG');
    assert.equal(png.readUInt32BE(16), size);
    assert.equal(png.readUInt32BE(20), size);
  }
});

test('only offline navigations use the fallback and assets use the precached key', async () => {
  const origin = 'https://kamrandev.me';
  const listeners = {};
  let online = true;
  const data = new Map([['/index.html', 'shell'], ['/assets/app.js', 'script']]);
  const worker = (await read('scripts/portfolio-worker.js')).toString()
    .replace("['__FILES__']", JSON.stringify([...data.keys()]));
  runInNewContext(worker, {
    URL,
    self: {
      location: { origin },
      addEventListener(name, fn) { listeners[name] = fn; },
    },
    caches: { open: async () => ({ match: key => data.get(key) }) },
    fetch: async () => {
      if (online) return 'latest';
      throw new Error('offline');
    },
  });
  function visit(path, mode, method = 'GET') {
    let result;
    listeners.fetch({
      request: { url: new URL(path, origin).href, method, mode },
      respondWith(response) { result = response; },
    });
    return result;
  }
  assert.equal(await visit('/', 'navigate'), 'latest');
  online = false;
  assert.equal(await visit('/projects/', 'navigate'), 'shell');
  assert.equal(await visit('/assets/app.js', 'cors'), 'script');
  assert.equal(visit('/resume.pdf', 'navigate'), undefined);
  assert.equal(visit('https://example.org/', 'navigate'), undefined);
  assert.equal(visit('/contact', 'navigate', 'POST'), undefined);
});
