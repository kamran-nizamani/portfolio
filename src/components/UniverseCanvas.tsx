import { useLayoutEffect, useRef } from 'react';

import { observeSections } from './observeSections.js';

// One visible illustration per route. The WebGL backdrop is asleep while
// this smaller drawing surface owns the motion loop.
export default function UniverseCanvas({ world, paused }: { world: string; paused: boolean }) {
  const surface = useRef<HTMLCanvasElement>(null);
  const controller = useRef<{ sync(): void } | null>(null);
  const pausedRef = useRef(paused);

  useLayoutEffect(() => {
    pausedRef.current = paused;
    controller.current?.sync();
  }, [paused]);

  useLayoutEffect(() => {
    if (!surface.current) return;
    const canvas = surface.current;
    const compact = matchMedia('(pointer: coarse)').matches
      || innerWidth < 760 || (navigator.hardwareConcurrency || 8) <= 4;
    const pointer = matchMedia('(pointer:fine) and (hover:hover)');
    let seconds = 0, previous = 0, next = 0, id = 0, closed = false;
    let scene: ReturnType<typeof import('./universe').createUniverse> | undefined;
    let inView = true, interval = 1000 / (compact ? 30 : 60), slow = 0;
    let x = 0, y = 0, dx = 0, dy = 0;
    function render() {
      scene?.draw(seconds, x, y);
    }
    function resize() {
      const rect = canvas.getBoundingClientRect();
      const resolution = Math.min(compact ? 700 : 1040,
        Math.round(rect.width * Math.min(2, Math.max(1.34, devicePixelRatio))));
      if (!resolution || resolution === canvas.width) return;
      canvas.width = canvas.height = resolution;
      render();
    }
    function stopped() {
      return !scene || closed || document.hidden || pausedRef.current || !inView;
    }
    function tick(now: number) {
      id = 0;
      if (stopped()) return;
      const ms = previous ? now - previous : interval;
      if (now >= next - 1.3) {
        // Preserve the frame deadline across variable refresh intervals.
        next = next && now - next < interval ? next + interval : now + interval;
        const dt = Math.min(.085, ms / 1000);
        seconds += dt;
        previous = now;
        x += (dx - x) * (1 - Math.exp(-5 * dt));
        y += (dy - y) * (1 - Math.exp(-5 * dt));
        render();
        slow = ms > interval * 1.57 ? slow + 1 : Math.max(0, slow - 1);
        if (slow > 20) { interval = Math.min(50, interval * 1.5); slow = 0; }
      }
      id = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(id);
      previous = next = 0;
      if (!stopped()) id = requestAnimationFrame(tick);
    }
    function move(e: PointerEvent) {
      if (stopped() || !pointer.matches || e.pointerType === 'touch') return;
      dx = (e.clientX / innerWidth) * 2 - 1;
      dy = (e.clientY / innerHeight) * 2 - 1;
    }
    function leave() { dx = dy = 0; }
    controller.current = { sync };
    const cleanupSections = observeSections();
    const visibility = typeof IntersectionObserver === 'undefined' ? null :
      new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; sync(); });
    visibility?.observe(canvas);
    document.addEventListener('visibilitychange', sync);
    document.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerleave', leave);
    window.addEventListener('resize', resize);
    resize();
    import('./universe').then(({ createUniverse }) => {
      if (closed) return;
      scene = createUniverse(canvas, world);
      render();
      canvas.dataset.ready = 'true';
      sync();
    });
    return () => {
      closed = true;
      cancelAnimationFrame(id);
      controller.current = null;
      visibility?.disconnect();
      document.removeEventListener('visibilitychange', sync);
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', leave);
      window.removeEventListener('resize', resize);
      cleanupSections();
      scene?.dispose();
    };
  }, [world]);
  return <div className="universe-window" aria-hidden="true">
    <canvas className="universe-art" ref={surface} width="600" height="600" />
  </div>;
}
