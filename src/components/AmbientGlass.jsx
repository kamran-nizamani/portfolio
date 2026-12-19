import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useMotionPreference } from '../hooks/useMotionPreference';
import Glyph from './Glyph';
import HomeOrbit from './HomeOrbit';
import { followHeroScroll } from './heroScroll.js';
import UniverseCanvas from './UniverseCanvas';

/** Mount once outside the route tree so navigation reuses the same WebGL scene. */
export default function AmbientGlass({ home = false, showPortrait = false, world = null, controlTarget = null }) {
  const canvasRef = useRef(null);
  const sceneRef = useRef(null);
  const pausedRef = useRef(false);
  const reduceMotion = useMotionPreference();
  const [paused, setPaused] = useState(false);
  const motionPaused = paused || reduceMotion;
  const glInactive = Boolean(world);
  const inactiveRef = useRef(glInactive);

  useLayoutEffect(() => {
    if (!home || motionPaused) return;
    return followHeroScroll(canvasRef.current.parentElement);
  }, [home, motionPaused]);

  useLayoutEffect(() => {
    inactiveRef.current = glInactive;
    if (!glInactive) sceneRef.current?.reframe();
    sceneRef.current?.setPaused(motionPaused || glInactive);
  }, [home, showPortrait, glInactive, motionPaused]);

  useEffect(() => {
    const root = document.documentElement;
    const previous = root.dataset.glassMotion;
    return () => {
      if (previous === undefined) delete root.dataset.glassMotion;
      else root.dataset.glassMotion = previous;
    };
  }, []);

  useEffect(() => {
    pausedRef.current = motionPaused;
    document.documentElement.dataset.glassMotion = motionPaused ? 'paused' : 'running';
  }, [motionPaused]);

  useEffect(() => {
    if (reduceMotion) return;
    const canvas = canvasRef.current;
    let cancelled = false;
    let dispose = null;
    // Loading an illustration directly does not allocate an unused WebGL
    // context. Once created, the renderer survives travel between pages.
    const reveal = new MutationObserver(start);
    let timer;
    function start() {
      if (canvas.parentElement.hasAttribute('data-world')) return;
      reveal.disconnect();
      timer = window.setTimeout(loadScene, 0);
    }
    function loadScene() {
      import('./cinema')
        .then(({ createHeroScene }) => {
          if (cancelled || !canvas) return;
          try {
            dispose = createHeroScene(canvas, {
              ambient: true,
              paused: pausedRef.current || inactiveRef.current,
            });
            sceneRef.current = dispose;
          } catch {
            canvas.style.display = 'none';
          }
        })
        .catch(() => {
          if (!cancelled && canvas) canvas.style.display = 'none';
        });
    }
    reveal.observe(canvas.parentElement, { attributes: true, attributeFilter: ['data-world'] });
    start();
    return () => {
      cancelled = true;
      reveal.disconnect();
      window.clearTimeout(timer);
      dispose?.();
      if (sceneRef.current === dispose) sceneRef.current = null;
    };
  }, [reduceMotion]);

  return (
    <>
      <div
        className="horizon"
        data-scene={home ? 'home' : 'inner'}
        data-portrait={showPortrait || undefined}
        data-world={world || undefined}
      >
        <div className="horizon-still" aria-hidden="true" />
        {!reduceMotion && <canvas ref={canvasRef} aria-hidden="true" />}
        {home && <HomeOrbit />}
        {world && <UniverseCanvas key={world} world={world} paused={motionPaused} />}
        {showPortrait && (
          <div className="orbit-portrait">
            <img src="/profile.png" alt="Kamran Khan" width="408" height="408" />
          </div>
        )}
      </div>
      {!reduceMotion && controlTarget && createPortal(
        <button
          className="ambient-motion-toggle"
          type="button"
          onClick={() => setPaused((value) => !value)}
          aria-label={paused ? 'Resume site animations' : 'Pause site animations'}
          title={paused ? 'Resume motion' : 'Pause motion'}
        >
          <Glyph name={paused ? 'play' : 'pause'} size={14} />
          <span>{paused ? 'Resume motion' : 'Pause motion'}</span>
        </button>,
        controlTarget,
      )}
    </>
  );
}
