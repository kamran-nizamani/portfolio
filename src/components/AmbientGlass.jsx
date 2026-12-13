import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useMotionPreference } from '../hooks/useMotionPreference';
import Glyph from './Glyph';

/** Mount once outside the route tree so navigation reuses the same WebGL scene. */
export default function AmbientGlass({ controlTarget = null }) {
  const canvasRef = useRef(null);
  const sceneRef = useRef(null);
  const pausedRef = useRef(false);
  const reduceMotion = useMotionPreference();
  const [paused, setPaused] = useState(false);
  const motionPaused = paused || reduceMotion;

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
    sceneRef.current?.setPaused(motionPaused);
  }, [motionPaused]);

  useEffect(() => {
    if (reduceMotion) return;
    const canvas = canvasRef.current;
    let cancelled = false;
    let dispose = null;
    const timer = window.setTimeout(() => {
      import('./hero3d')
        .then(({ createHeroScene }) => {
          if (cancelled || !canvas) return;
          try {
            dispose = createHeroScene(canvas, {
              ambient: true,
              paused: pausedRef.current,
            });
            sceneRef.current = dispose;
          } catch {
            canvas.style.display = 'none';
          }
        })
        .catch(() => {
          if (!cancelled && canvas) canvas.style.display = 'none';
        });
    }, 300);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      dispose?.();
      if (sceneRef.current === dispose) sceneRef.current = null;
    };
  }, [reduceMotion]);

  return (
    <>
      <div className="ambient-glass" aria-hidden="true">
        {!reduceMotion && <canvas ref={canvasRef} />}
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
