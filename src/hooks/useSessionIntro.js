import { useCallback, useLayoutEffect, useRef, useState } from 'react';

export const INTRO_DURATION_MS = 8000;
export const INTRO_SESSION_KEY = 'kamran.portfolio.intro.v1';

export function isPlainHome(location) {
  return location.pathname === '/' && !location.search && !location.hash;
}

export function shouldPlayIntro(location, reducedMotion, storage) {
  if (!isPlainHome(location) || reducedMotion || !storage) return false;
  try {
    return storage.getItem(INTRO_SESSION_KEY) === null;
  } catch {
    return false;
  }
}

export function markIntroSession(storage) {
  try {
    storage.setItem(INTRO_SESSION_KEY, '1');
    return true;
  } catch {
    return false;
  }
}

function getSessionStorage() {
  try {
    return window.sessionStorage;
  } catch {
    return null;
  }
}

export function useSessionIntro(location, reducedMotion) {
  const [playing, setPlaying] = useState(() =>
    shouldPlayIntro(location, reducedMotion, getSessionStorage()),
  );
  const consumed = useRef(false);
  const eligibleNow = isPlainHome(location) && !reducedMotion;
  const dismiss = useCallback(() => setPlaying(false), []);

  // Consume the first document visit, including direct links and reduced motion.
  // Mark before playback so a refresh during the intro does not replay it.
  useLayoutEffect(() => {
    if (consumed.current) return;
    consumed.current = true;
    if (!markIntroSession(getSessionStorage())) dismiss();
  }, [dismiss]);

  useLayoutEffect(() => {
    if (!eligibleNow) dismiss();
  }, [eligibleNow, dismiss]);

  return { show: playing && eligibleNow, dismiss };
}
