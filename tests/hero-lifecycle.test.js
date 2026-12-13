import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

// Exercise the actual scene lifecycle with a renderer/DOM boundary double.
// No GPU is needed to verify scheduling, preference changes, or teardown.
const source = readFileSync(
  new URL('../src/components/hero3d.js', import.meta.url),
  'utf8',
)
  .replace(/^import\s[\s\S]*?\sfrom\s['"]three['"];?\s*/, '')
  .replace('export function createHeroScene', 'function createHeroScene');

function fixture({ reduced = false } = {}) {
  class Events {
    listeners = new Map();
    addEventListener(type, handler) {
      if (!this.listeners.has(type)) this.listeners.set(type, new Set());
      this.listeners.get(type).add(handler);
    }
    removeEventListener(type, handler) {
      this.listeners.get(type)?.delete(handler);
    }
    emit(type, event = {}) {
      for (const handler of this.listeners.get(type) || []) handler(event);
    }
    count() {
      return [...this.listeners.values()].reduce(
        (total, set) => total + set.size,
        0,
      );
    }
  }

  const reducedMedia = Object.assign(new Events(), { matches: reduced });
  const compactMedia = Object.assign(new Events(), { matches: false });
  const document = Object.assign(new Events(), { hidden: false });
  const canvas = Object.assign(new Events(), {
    style: {},
    parentElement: { clientWidth: 400, clientHeight: 500 },
  });
  const queuedFrames = new Map();
  let sequence = 0;
  const window = {
    devicePixelRatio: 2,
    matchMedia: (query) =>
      query.includes('reduced-motion') ? reducedMedia : compactMedia,
    requestAnimationFrame: (callback) => {
      const id = ++sequence;
      queuedFrames.set(id, callback);
      return id;
    },
    cancelAnimationFrame: (id) => queuedFrames.delete(id),
  };

  const resources = [];
  const renderers = [];
  const observers = [];
  class Resource {
    disposed = false;
    constructor() {
      resources.push(this);
    }
    setAttribute() {}
    dispose() {
      this.disposed = true;
    }
  }
  class Object3D {
    rotation = { x: 0, y: 0, z: 0, set() {} };
    position = { z: 0 };
    children = [];
    add(item) {
      this.children.push(item);
    }
    clear() {
      this.children = [];
    }
    updateProjectionMatrix() {}
  }
  class Renderer {
    renders = 0;
    disposed = false;
    constructor() {
      renderers.push(this);
    }
    setClearColor() {}
    setPixelRatio() {}
    setSize() {}
    render() {
      assert.equal(this.disposed, false, 'must not render after disposal');
      this.renders++;
    }
    dispose() {
      this.disposed = true;
    }
  }
  class Observer {
    connected = true;
    constructor(callback) {
      this.callback = callback;
      observers.push(this);
    }
    observe(target) {
      this.target = target;
    }
    disconnect() {
      this.connected = false;
    }
  }

  const createHeroScene = runInNewContext(`${source}\ncreateHeroScene`, {
    window,
    document,
    WebGLRenderer: Renderer,
    Scene: Object3D,
    PerspectiveCamera: Object3D,
    Group: Object3D,
    Mesh: Object3D,
    LineLoop: Object3D,
    Points: Object3D,
    BufferGeometry: Resource,
    IcosahedronGeometry: Resource,
    LineBasicMaterial: Resource,
    MeshBasicMaterial: Resource,
    PointsMaterial: Resource,
    Float32BufferAttribute: class {},
    ResizeObserver: Observer,
    IntersectionObserver: Observer,
  });

  const dispose = createHeroScene(canvas);
  const intersection = observers.find((observer) => observer.target === canvas);
  const setReduced = (matches) => {
    reducedMedia.matches = matches;
    reducedMedia.emit('change', { matches });
  };
  const setHidden = (hidden) => {
    document.hidden = hidden;
    document.emit('visibilitychange');
  };
  const setVisible = (isIntersecting) =>
    intersection.callback([{ isIntersecting }]);
  const frame = (time) => {
    const callbacks = [...queuedFrames.values()];
    queuedFrames.clear();
    callbacks.forEach((callback) => callback(time));
  };
  return {
    dispose,
    canvas,
    document,
    reducedMedia,
    queuedFrames,
    resources,
    renderers,
    observers,
    setReduced,
    setHidden,
    setVisible,
    frame,
  };
}

test('reduced motion cannot be restarted by visibility or intersection callbacks', () => {
  const scene = fixture({ reduced: true });
  assert.equal(scene.queuedFrames.size, 0);
  scene.setVisible(true);
  scene.setHidden(true);
  scene.setHidden(false);
  assert.equal(scene.queuedFrames.size, 0);
  scene.setReduced(false);
  assert.equal(scene.queuedFrames.size, 1);
  scene.setReduced(true);
  assert.equal(scene.queuedFrames.size, 0);
  scene.dispose();
});

test('offscreen, background, and lost-context scenes stop and resume only when eligible', () => {
  const scene = fixture();
  assert.equal(scene.queuedFrames.size, 1);
  scene.frame(100);
  assert.equal(scene.queuedFrames.size, 1, 'one recurring loop');
  scene.setVisible(false);
  assert.equal(scene.queuedFrames.size, 0);
  scene.setHidden(true);
  scene.setVisible(true);
  assert.equal(
    scene.queuedFrames.size,
    0,
    'visible canvas must not animate in a background tab',
  );
  scene.setHidden(false);
  assert.equal(scene.queuedFrames.size, 1);

  let prevented = false;
  scene.canvas.emit('webglcontextlost', {
    preventDefault() {
      prevented = true;
    },
  });
  assert.equal(prevented, true);
  assert.equal(scene.canvas.style.opacity, '0');
  assert.equal(scene.queuedFrames.size, 0);
  scene.setVisible(true);
  assert.equal(scene.queuedFrames.size, 0);
  scene.canvas.emit('webglcontextrestored');
  assert.equal(scene.canvas.style.opacity, '1');
  assert.equal(scene.queuedFrames.size, 1);
  scene.dispose();
});

test('teardown cancels all frames, listeners and observers and releases GPU resources', () => {
  const scene = fixture();
  scene.frame(100);
  scene.dispose();
  assert.equal(scene.queuedFrames.size, 0);
  assert.equal(scene.canvas.count(), 0);
  assert.equal(scene.document.count(), 0);
  assert.equal(scene.reducedMedia.count(), 0);
  assert.ok(scene.observers.every((observer) => !observer.connected));
  assert.ok(scene.resources.length > 0);
  assert.ok(scene.resources.every((resource) => resource.disposed));
  assert.ok(scene.renderers.every((renderer) => renderer.disposed));
  // An observer notification already queued before disconnect must stay inert.
  scene.setVisible(true);
  assert.equal(scene.queuedFrames.size, 0);
});
