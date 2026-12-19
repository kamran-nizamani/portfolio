import assert from 'node:assert/strict';
import test from 'node:test';
import { heroOffset, followHeroScroll } from '../src/components/heroScroll.js';

for (const compact of [false, true]) {
  test(`hero follows early scroll and exits with the page on ${compact ? 'mobile' : 'desktop'}`, () => {
    const limit = compact ? 37 : 250;
    const offset = (y) => heroOffset(y, limit, compact);
    const screenY = (y) => offset(y) - y;
    assert.equal(offset(-30), 0);
    assert.equal(offset(0), 0);
    assert.ok(screenY(limit * .4) > screenY(limit * .2));
    assert.ok(screenY(limit * .2) > 0);
    assert.ok(screenY(2 * limit) < 0);
    assert.equal(offset(5 * limit), limit);
    let previous = 0;
    for (let y = 0; y <= 2 * limit; y++) {
      const drift = offset(y);
      assert.ok(drift >= previous && drift <= limit);
      assert.ok(drift - previous <= 1.50001);
      previous = drift;
    }
  });
}

test('the scroll listener sleeps when hidden and releases its animation frame on cleanup', (t) => {
  const events = new EventTarget();
  const doc = new EventTarget();
  const pending = new Map();
  const vars = new Map();
  let next = 0;
  const globals = {
    window: Object.assign(events, { innerWidth: 1366, innerHeight: 820, scrollY: 110, matchMedia: () => ({ matches: false }) }),
    document: doc,
    requestAnimationFrame(fn) { pending.set(++next, fn); return next; },
    cancelAnimationFrame(id) { pending.delete(id); },
  };
  for (const [key, value] of Object.entries(globals)) {
    const old = Object.getOwnPropertyDescriptor(globalThis, key);
    globalThis[key] = value;
    t.after(() => {
      if (old) Object.defineProperty(globalThis, key, old);
      else delete globalThis[key];
    });
  }
  const stop = followHeroScroll({ style: {
    getPropertyValue: key => vars.get(key),
    setProperty: (key, value) => vars.set(key, value),
    removeProperty: key => vars.delete(key),
  } });
  const tick = (ms) => {
    const frame = [...pending.values()];
    pending.clear();
    frame.forEach(fn => fn(ms));
  };
  tick(16);
  assert.ok(parseFloat(vars.get('--hero-drift')) > 110);
  doc.hidden = true;
  tick(32);
  events.dispatchEvent(new Event('scroll'));
  assert.equal(pending.size, 0);
  doc.hidden = false;
  doc.dispatchEvent(new Event('visibilitychange'));
  events.dispatchEvent(new Event('scroll'));
  assert.equal(pending.size, 1);
  stop();
  events.dispatchEvent(new Event('scroll'));
  assert.equal(pending.size, 0);
  assert.equal(vars.size, 0);
});
