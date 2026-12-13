import {
  WebGLRenderer,
  Scene,
  PerspectiveCamera,
  BufferGeometry,
  Float32BufferAttribute,
  LineBasicMaterial,
  LineLoop,
  Group,
  IcosahedronGeometry,
  MeshBasicMaterial,
  Mesh,
  PointsMaterial,
  Points,
} from 'three';
/** A small orbital scene constrained to the portrait panel. */
export function createHeroScene(canvas) {
  const parent = canvas.parentElement;
  if (!parent) return () => {};
  const media = window.matchMedia('(prefers-reduced-motion: reduce)');
  const compact = window.matchMedia('(max-width: 767px)').matches;
  const renderer = new WebGLRenderer({
    canvas,
    alpha: true,
    antialias: !compact,
    powerPreference: 'low-power',
  });
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(
    Math.min(window.devicePixelRatio || 1, compact ? 1 : 1.5),
  );
  const scene = new Scene(),
    camera = new PerspectiveCamera(42, 1, 0.1, 30);
  camera.position.z = 6.5;
  const group = new Group();
  scene.add(group);
  const resources = [];
  for (let ring = 0; ring < 3; ring++) {
    const values = [];
    for (let i = 0; i < 100; i++) {
      const theta = (i / 100) * Math.PI * 2;
      values.push(
        Math.cos(theta) * (1.65 + ring * 0.2),
        Math.sin(theta) * (1.65 + ring * 0.2),
        0,
      );
    }
    const geometry = new BufferGeometry();
    geometry.setAttribute('position', new Float32BufferAttribute(values, 3));
    const material = new LineBasicMaterial({
      color: ring === 1 ? 0x9eb6d0 : 0x43dce6,
      transparent: true,
      opacity: ring === 1 ? 0.11 : 0.26,
    });
    const line = new LineLoop(geometry, material);
    line.rotation.set(0.55 + ring * 0.6, ring * 0.65, 0.35 + ring * 0.3);
    group.add(line);
    resources.push(geometry, material);
  }
  const geometry = new IcosahedronGeometry(0.48, 0),
    material = new MeshBasicMaterial({
      color: 0x52dde7,
      wireframe: true,
      transparent: true,
      opacity: 0.3,
    });
  const core = new Mesh(geometry, material);
  group.add(core);
  resources.push(geometry, material);
  const particleGeometry = new BufferGeometry(),
    points = [],
    count = compact ? 24 : 48;
  for (let i = 0; i < count; i++) {
    const angle = i * 2.399963,
      radius = 1.6 + (i % 7) * 0.12;
    points.push(
      Math.cos(angle) * radius,
      Math.sin(angle) * radius,
      Math.sin(i) * 0.6,
    );
  }
  particleGeometry.setAttribute(
    'position',
    new Float32BufferAttribute(points, 3),
  );
  const particleMaterial = new PointsMaterial({
    color: 0x7de6ed,
    size: 0.024,
    transparent: true,
    opacity: 0.55,
  });
  group.add(new Points(particleGeometry, particleMaterial));
  resources.push(particleGeometry, particleMaterial);
  let frame = 0,
    visible = true,
    disposed = false,
    lost = false,
    last = 0,
    elapsed = 0;
  const frameMs = 1000 / (compact ? 20 : 30),
    draw = () => renderer.render(scene, camera);
  const stop = () => {
    window.cancelAnimationFrame(frame);
    frame = 0;
    last = 0;
  };
  const canAnimate = () =>
    !disposed && !lost && visible && !document.hidden && !media.matches;
  const loop = (now) => {
    frame = 0;
    if (!canAnimate()) return;
    if (!last || now - last >= frameMs) {
      elapsed += last ? Math.min(now - last, 100) * 0.001 : 0;
      last = now;
      group.rotation.y = Math.sin(elapsed * 0.12) * 0.22;
      group.rotation.z = elapsed * 0.025;
      core.rotation.y = elapsed * 0.16;
      core.rotation.x = elapsed * 0.08;
      draw();
    }
    frame = window.requestAnimationFrame(loop);
  };
  const start = () => {
    if (!frame && canAnimate()) frame = window.requestAnimationFrame(loop);
  };
  const update = () => {
    stop();
    if (media.matches && !lost) draw();
    else start();
  };
  const resize = () => {
    if (disposed || lost) return;
    const width = Math.max(parent.clientWidth, 1),
      height = Math.max(parent.clientHeight, 1);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    draw();
  };
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(parent);
  const observer = new IntersectionObserver((entries) => {
    visible = entries[0].isIntersecting;
    visible ? start() : stop();
  });
  observer.observe(canvas);
  const contextLost = (event) => {
    event.preventDefault();
    lost = true;
    stop();
    canvas.style.opacity = '0';
  };
  const contextRestored = () => {
    lost = false;
    canvas.style.opacity = '1';
    resize();
    update();
  };
  canvas.addEventListener('webglcontextlost', contextLost);
  canvas.addEventListener('webglcontextrestored', contextRestored);
  document.addEventListener('visibilitychange', update);
  media.addEventListener('change', update);
  resize();
  start();
  return () => {
    disposed = true;
    stop();
    observer.disconnect();
    resizeObserver.disconnect();
    document.removeEventListener('visibilitychange', update);
    media.removeEventListener('change', update);
    canvas.removeEventListener('webglcontextlost', contextLost);
    canvas.removeEventListener('webglcontextrestored', contextRestored);
    resources.forEach((resource) => resource.dispose());
    scene.clear();
    renderer.dispose();
  };
}
