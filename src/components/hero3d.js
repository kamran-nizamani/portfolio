import {
  WebGLRenderer,
  Scene,
  PerspectiveCamera,
  Group,
  Mesh,
  TorusKnotGeometry,
  TorusGeometry,
  SphereGeometry,
  MeshPhysicalMaterial,
  HemisphereLight,
  DirectionalLight,
  DataTexture,
  RGBAFormat,
  EquirectangularReflectionMapping,
  LinearFilter,
  SRGBColorSpace,
  ACESFilmicToneMapping,
} from 'three';

/** Small, local studio light map: broad softboxes reflected by the sculpture. */
function createStudioEnvironment() {
  const width = 256;
  const height = 128;
  const pixels = new Uint8Array(width * height * 4);
  for (let y = 0; y < height; y++) {
    const v = y / (height - 1);
    const ceiling = (Math.cos(v * Math.PI) + 1) * 0.5;
    for (let x = 0; x < width; x++) {
      const u = x / (width - 1);
      const key = Math.exp(
        -Math.pow((u - 0.22) / 0.075, 4) - Math.pow((v - 0.44) / 0.32, 8),
      );
      const rim = Math.exp(
        -Math.pow((u - 0.73) / 0.045, 4) - Math.pow((v - 0.48) / 0.4, 8),
      );
      const fill = Math.exp(
        -Math.pow((u - 0.89) / 0.18, 4) - Math.pow((v - 0.25) / 0.18, 4),
      );
      const light = Math.max(key, rim * 0.92, fill * 0.42);
      const offset = (y * width + x) * 4;
      pixels[offset] = Math.min(255, Math.round((0.17 + ceiling * 0.3 + light * 0.72) * 255));
      pixels[offset + 1] = Math.min(255, Math.round((0.2 + ceiling * 0.3 + light * 0.7) * 255));
      pixels[offset + 2] = Math.min(255, Math.round((0.21 + ceiling * 0.29 + light * 0.69) * 255));
      pixels[offset + 3] = 255;
    }
  }
  const texture = new DataTexture(pixels, width, height, RGBAFormat);
  texture.mapping = EquirectangularReflectionMapping;
  texture.colorSpace = SRGBColorSpace;
  texture.magFilter = LinearFilter;
  texture.minFilter = LinearFilter;
  texture.needsUpdate = true;
  return texture;
}

/** A single, locally lit glass scene; ambient mode keeps the reading lane clear. */
export function createHeroScene(canvas, { ambient: ambientMode = false, paused: initiallyPaused = false } = {}) {
  const parent = canvas.parentElement;
  if (!parent) return () => {};
  const media = window.matchMedia('(prefers-reduced-motion: reduce)');
  const compact = window.matchMedia('(max-width: 767px)').matches;
  const renderer = new WebGLRenderer({
    canvas,
    alpha: true,
    // Smooth the curved glass edges; compact scenes still use DPR 1 and 20 fps.
    antialias: true,
    powerPreference: 'low-power',
  });
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(
    Math.min(window.devicePixelRatio || 1, compact ? 1 : ambientMode ? 1.25 : 1.5),
  );
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  const scene = new Scene(),
    camera = new PerspectiveCamera(42, 1, 0.1, 30);
  camera.position.z = 6.5;
  const sculpture = new Group();
  scene.add(sculpture);

  const studio = createStudioEnvironment();
  scene.environment = studio;
  const resources = [studio];

  const ambient = new HemisphereLight(0xffffff, 0x94aaa1, 1.8);
  const keyLight = new DirectionalLight(0xffffff, 3.2);
  keyLight.position.set(-3.5, 4.5, 5);
  const fillLight = new DirectionalLight(0xe1eee6, 1.25);
  fillLight.position.set(4, -1, 3);
  const rimLight = new DirectionalLight(0xffffff, 2.1);
  rimLight.position.set(1, 3, -4);
  scene.add(ambient, keyLight, fillLight, rimLight);

  const ribbonGeometry = new TorusKnotGeometry(
    0.43, 0.115, compact ? 96 : 144, compact ? 10 : 16, 2, 3,
  );
  ribbonGeometry.scale(1.08, 0.9, 0.62);
  const loopGeometry = new TorusGeometry(0.4, 0.12, compact ? 12 : 16, compact ? 72 : 96);
  loopGeometry.scale(1, 0.9, 0.72);
  const pearlGeometry = new SphereGeometry(0.2, compact ? 24 : 32, compact ? 16 : 24);

  // Alpha blending provides restrained translucency without a transmission pass.
  const silver = new MeshPhysicalMaterial({
    color: 0xd2dfdc,
    metalness: 0.48,
    roughness: 0.17,
    clearcoat: 1,
    clearcoatRoughness: 0.12,
    envMapIntensity: 1.4,
    transparent: true,
    opacity: 0.87,
    depthWrite: false,
  });
  const sage = new MeshPhysicalMaterial({
    color: 0x8eb7a6,
    metalness: 0.24,
    roughness: 0.13,
    clearcoat: 1,
    clearcoatRoughness: 0.09,
    envMapIntensity: 1.25,
    transparent: true,
    opacity: 0.82,
    depthWrite: false,
  });
  const pearlMaterial = new MeshPhysicalMaterial({
    color: 0xeff0e4,
    metalness: 0.16,
    roughness: 0.08,
    clearcoat: 1,
    clearcoatRoughness: 0.08,
    envMapIntensity: 1.5,
    transparent: true,
    opacity: 0.92,
    depthWrite: false,
  });
  resources.push(ribbonGeometry, loopGeometry, pearlGeometry, silver, sage, pearlMaterial);

  const ribbon = new Mesh(ribbonGeometry, silver);
  const loopForm = new Mesh(loopGeometry, sage);
  const pearl = new Mesh(pearlGeometry, pearlMaterial);
  sculpture.add(ribbon, loopForm, pearl);
  if (ambientMode) {
    const scale = compact ? 0.72 : 1.12;
    ribbon.scale.setScalar(scale);
    loopForm.scale.setScalar(scale);
    pearl.scale.setScalar(compact ? 0.85 : 1.2);
  }

  let frame = 0,
    visible = true,
    paused = initiallyPaused,
    disposed = false,
    lost = false,
    last = 0,
    elapsed = 0,
    halfWidth = 2;
  const pose = () => {
    const left = ambientMode
      ? -(halfWidth - (compact ? 0.02 : 0.16))
      : -Math.min(1.04, Math.max(0.65, halfWidth - 0.94));
    const right = ambientMode
      ? halfWidth - (compact ? 0.02 : 0.15)
      : Math.min(1.26, Math.max(0.7, halfWidth - 0.68));
    ribbon.position.set(left, (ambientMode ? -1.5 : -1.06) + Math.sin(elapsed * 0.62) * 0.055, -0.32);
    ribbon.rotation.set(
      0.45 + Math.sin(elapsed * 0.27) * 0.12,
      0.2 + elapsed * 0.1,
      -0.38 + Math.sin(elapsed * 0.31) * 0.1,
    );
    loopForm.position.set(right, (ambientMode ? 1.25 : 1.46) + Math.sin(elapsed * 0.55 + 1.2) * 0.045, -0.2);
    loopForm.rotation.set(
      0.82 + Math.sin(elapsed * 0.23) * 0.12,
      -0.35 + Math.sin(elapsed * 0.25) * 0.28,
      -0.45 + elapsed * 0.09,
    );
    pearl.position.set(
      ambientMode ? halfWidth - (compact ? 0.14 : 0.3) : Math.min(1.43, halfWidth - 0.38),
      (ambientMode ? -1.5 : -0.7) + Math.sin(elapsed * 0.7 + 2) * 0.075,
      0.18,
    );
  };
  const frameMs = 1000 / (compact ? 20 : ambientMode ? 24 : 30),
    draw = () => renderer.render(scene, camera);
  const stop = () => {
    window.cancelAnimationFrame(frame);
    frame = 0;
    last = 0;
  };
  const canAnimate = () =>
    !disposed && !lost && !paused && visible && !document.hidden && !media.matches;
  const loop = (now) => {
    frame = 0;
    if (!canAnimate()) return;
    if (!last || now - last >= frameMs) {
      elapsed += last ? Math.min(now - last, 100) * 0.001 : 0;
      last = now;
      // Fixed-camera motion makes the glass dimensional without crossing the text.
      pose();
      draw();
    }
    frame = window.requestAnimationFrame(loop);
  };
  const start = () => {
    if (!frame && canAnimate()) frame = window.requestAnimationFrame(loop);
  };
  const update = () => {
    if (disposed) return;
    stop();
    if ((media.matches || paused) && !lost && visible && !document.hidden) draw();
    else start();
  };
  const resize = () => {
    if (disposed || lost) return;
    const width = Math.max(parent.clientWidth, 1),
      height = Math.max(parent.clientHeight, 1);
    camera.aspect = width / height;
    halfWidth = Math.tan((42 * Math.PI) / 360) * camera.position.z * camera.aspect;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    pose();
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
    if (disposed) return;
    event.preventDefault();
    lost = true;
    stop();
    canvas.style.opacity = '0';
  };
  const contextRestored = () => {
    if (disposed) return;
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
  const dispose = () => {
    if (disposed) return;
    disposed = true;
    stop();
    observer.disconnect();
    resizeObserver.disconnect();
    document.removeEventListener('visibilitychange', update);
    media.removeEventListener('change', update);
    canvas.removeEventListener('webglcontextlost', contextLost);
    canvas.removeEventListener('webglcontextrestored', contextRestored);
    scene.environment = null;
    resources.forEach((resource) => resource.dispose());
    scene.clear();
    renderer.dispose();
  };
  // Keep the renderer and its current pose when paused instead of rebuilding it.
  dispose.setPaused = (value) => {
    if (disposed) return;
    paused = Boolean(value);
    update();
  };
  return dispose;
}
