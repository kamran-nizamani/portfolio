import { useLayoutEffect, useSyncExternalStore } from 'react';
import { canPlay, changeWorld, isEnabled, subscribe, toggleSound } from '../lib/sceneSound';

export default function SoundToggle({ path }: { path: string }) {
  const on = useSyncExternalStore(subscribe, isEnabled);
  useLayoutEffect(() => { changeWorld(path); }, [path]);

  if (!canPlay) return null;
  return (
    <button
      className="scene-sound"
      type="button"
      aria-label="Site sound"
      aria-pressed={on}
      title={on ? 'Mute sound' : 'Turn sound on'}
      onClick={toggleSound}
    >
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none"
        stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 9h4l5-4v14l-5-4H3z" />
        <path d={on ? 'M15.5 8.5a5 5 0 0 1 0 7m3-10a9.2 9.2 0 0 1 0 13' : 'm16 10 5 5m0-5-5 5'} />
      </svg>
      <span aria-hidden="true">{on ? 'Sound on' : 'Sound off'}</span>
    </button>
  );
}
