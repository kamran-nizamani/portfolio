import test from 'node:test';
import assert from 'node:assert/strict';
import {
  INTRO_DURATION_MS, INTRO_SESSION_KEY, isPlainHome, markIntroSession, shouldPlayIntro,
} from '../src/hooks/useSessionIntro.js';

const home = { pathname: '/', search: '', hash: '' };
function createStorage() {
  const data = new Map();
  return {
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => data.set(key, value),
  };
}

test('intro plays only on the first plain homepage visit and lasts eight seconds', () => {
  const storage = createStorage();
  assert.equal(INTRO_DURATION_MS, 8000);
  assert.equal(isPlainHome(home), true);
  assert.equal(shouldPlayIntro(home, false, storage), true);
  assert.equal(markIntroSession(storage), true);
  assert.equal(storage.getItem(INTRO_SESSION_KEY), '1');
  assert.equal(shouldPlayIntro(home, false, storage), false);
  assert.equal(shouldPlayIntro(home, false, createStorage()), true);
});

test('section, project, query and other direct links bypass the intro', () => {
  for (const location of [
    { ...home, hash: '#work-network' },
    { ...home, search: '?focus=ai' },
    { ...home, pathname: '/projects/agentiq' },
    { ...home, pathname: '/contact' },
  ]) {
    const storage = createStorage();
    assert.equal(isPlainHome(location), false);
    assert.equal(shouldPlayIntro(location, false, storage), false);
    assert.equal(markIntroSession(storage), true);
    assert.equal(shouldPlayIntro(home, false, storage), false);
  }
});

test('reduced motion and inaccessible session storage fail open', () => {
  assert.equal(shouldPlayIntro(home, true, createStorage()), false);
  assert.equal(shouldPlayIntro(home, false, null), false);
  const inaccessible = {
    getItem() { throw new Error('blocked'); },
    setItem() { throw new Error('blocked'); },
  };
  assert.equal(shouldPlayIntro(home, false, inaccessible), false);
  assert.equal(markIntroSession(inaccessible), false);
  assert.equal(markIntroSession(null), false);
});
