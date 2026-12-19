import assert from 'node:assert/strict';
import test from 'node:test';
import { routeDefinitions } from '../src/data/routes.js';
import { worldFor, worlds } from '../src/data/worlds.js';

test('Home and About stay out of the new illustration set', () => {
  for (const path of ['/', '/about', '/ABOUT/']) assert.equal(worldFor(path), null);
});
test('each remaining published page resolves to a different space scene', () => {
  const paths = routeDefinitions.map(r=>r.path).filter(p=>p!=='/' && p!=='/about');
  assert.deepEqual(Object.keys(worlds).sort(), [...paths].sort());
  assert.equal(new Set(paths.map(worldFor)).size, paths.length);
  assert.equal(paths.filter(p=>p.startsWith('/projects/')).length, 10);
  for(const p of paths) assert.equal(worldFor(p+'/'),worldFor(p));
});
test('unknown pages use an eclipse without inheriting the last project',()=>{
  assert.equal(worldFor('/projects/missing'),'eclipse');
  assert.equal(worldFor('/wrong'),'eclipse');
});
