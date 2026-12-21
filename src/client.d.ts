/// <reference types="vite/client" />

import 'react';

declare module 'react' {
  interface CSSProperties {
    [key: `--${string}`]: string | number | undefined;
  }
}

declare global {
  // The small part of the optional, self-hosted animation API used by SiteMotion.
  interface SceneTween {
    paused(value: boolean): void;
    kill(): void;
    revert(): void;
    fromTo(target: Element | string | null, from: object, to: object, at?: number): SceneTween;
  }
  interface Window {
    gsap?: Pick<SceneTween, 'fromTo'> & { timeline(): SceneTween };
    webkitAudioContext?: typeof AudioContext;
  }
}
