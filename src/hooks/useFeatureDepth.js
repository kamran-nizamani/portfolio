import { useEffect } from 'react';
import { useMotionPreference } from './useMotionPreference';

/** One delegated pointer listener adds depth to visible feature surfaces. */
export function useFeatureDepth(routeKey) {
  const reducedMotion = useMotionPreference();

  useEffect(() => {
    const root = document.querySelector('main');
    const pointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!root || reducedMotion) return;

    let active = null;
    let frame = 0;
    let position = null;

    const reset = () => {
      window.cancelAnimationFrame(frame);
      frame = 0;
      position = null;
      if (!active) return;
      active.removeAttribute('data-depth-active');
      active.style.removeProperty('--depth-rx');
      active.style.removeProperty('--depth-ry');
      active.style.removeProperty('--depth-light-x');
      active.style.removeProperty('--depth-light-y');
      active = null;
    };

    const paint = () => {
      frame = 0;
      if (!active?.isConnected || !position) return reset();
      const bounds = active.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return reset();
      const x = Math.max(-0.5, Math.min(0.5, (position.x - bounds.left) / bounds.width - 0.5));
      const y = Math.max(-0.5, Math.min(0.5, (position.y - bounds.top) / bounds.height - 0.5));
      // A large reading surface needs less rotation than a small skill tile.
      const angle = bounds.width > 850 ? 1.4 : bounds.height > 450 ? 2 : 4;
      active.style.setProperty('--depth-rx', `${(-y * angle).toFixed(2)}deg`);
      active.style.setProperty('--depth-ry', `${(x * angle).toFixed(2)}deg`);
      active.style.setProperty('--depth-light-x', `${((x + 0.5) * 100).toFixed(1)}%`);
      active.style.setProperty('--depth-light-y', `${((y + 0.5) * 100).toFixed(1)}%`);
    };

    const move = (event) => {
      if (!pointer.matches || event.pointerType === 'touch' ||
          document.documentElement.dataset.glassMotion === 'paused') return reset();
      const card = event.target?.closest?.('[data-depth-card]');
      if (!card || !root.contains(card) ||
          ['contact', 'resume'].includes(card.dataset.depthCard) ||
          card.closest('dialog') || card.querySelector(':focus-within:is(input, textarea, select)')) {
        return reset();
      }
      if (card !== active) {
        reset();
        active = card;
        active.setAttribute('data-depth-active', 'true');
      }
      position = { x: event.clientX, y: event.clientY };
      if (!frame) frame = window.requestAnimationFrame(paint);
    };

    const motionObserver = new MutationObserver(reset);
    motionObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-glass-motion'],
    });
    root.addEventListener('pointermove', move, { passive: true });
    root.addEventListener('pointerleave', reset);
    root.addEventListener('pointerdown', reset);
    root.addEventListener('focusin', reset);
    window.addEventListener('scroll', reset, { passive: true });
    window.addEventListener('blur', reset);
    pointer.addEventListener('change', reset);

    return () => {
      reset();
      motionObserver.disconnect();
      root.removeEventListener('pointermove', move);
      root.removeEventListener('pointerleave', reset);
      root.removeEventListener('pointerdown', reset);
      root.removeEventListener('focusin', reset);
      window.removeEventListener('scroll', reset);
      window.removeEventListener('blur', reset);
      pointer.removeEventListener('change', reset);
    };
  }, [routeKey, reducedMotion]);
}
