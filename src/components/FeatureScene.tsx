import { useEffect, useRef } from 'react';
import '../styles/feature-scenes.css';

const variants = new Set([
  'projects',
  'research',
  'open-source',
  'skills',
  'experience',
  'contact',
  'about',
  'resume',
]);
const cubeFaces = ['front', 'back', 'right', 'left', 'top', 'bottom'];

function GlassCube({ position }: { position: string }) {
  return (
    <span className={`feature-scene__cube feature-scene__cube--${position} feature-scene__motion`}>
      {cubeFaces.map((face) => (
        <span
          className={`feature-scene__face feature-scene__face--${face}`}
          key={face}
        />
      ))}
    </span>
  );
}

function Sculpture({ variant }: { variant: string }) {
  switch (variant) {
    case 'research':
      return (
        <>
          <span className="feature-scene__ring feature-scene__ring--one feature-scene__motion" />
          <span className="feature-scene__ring feature-scene__ring--two feature-scene__motion" />
          <span className="feature-scene__ring feature-scene__ring--three feature-scene__motion" />
          <span className="feature-scene__orb feature-scene__orb--core" />
          <span className="feature-scene__orbit feature-scene__motion">
            <span className="feature-scene__orb feature-scene__orb--satellite" />
          </span>
        </>
      );
    case 'open-source':
      return (
        <>
          {['stem', 'left', 'right'].map((branch) => (
            <span className={`feature-scene__branch feature-scene__branch--${branch}`} key={branch}>
              <span className="feature-scene__branch-signal feature-scene__motion" />
            </span>
          ))}
          {['root', 'fork', 'left', 'right'].map((node) => (
            <span
              className={`feature-scene__branch-node feature-scene__branch-node--${node} feature-scene__motion`}
              key={node}
            />
          ))}
        </>
      );
    case 'skills':
      return (
        <>
          <GlassCube position="one" />
          <GlassCube position="two" />
          <GlassCube position="three" />
        </>
      );
    case 'experience':
      return (
        <>
          {['one', 'two', 'three', 'four'].map((step) => (
            <span className={`feature-scene__step feature-scene__step--${step} feature-scene__motion`} key={step} />
          ))}
        </>
      );
    case 'contact':
      return (
        <>
          <span className="feature-scene__envelope feature-scene__envelope--back" />
          <span className="feature-scene__envelope feature-scene__envelope--left" />
          <span className="feature-scene__envelope feature-scene__envelope--right" />
          <span className="feature-scene__envelope feature-scene__envelope--flap feature-scene__motion" />
        </>
      );
    case 'about':
      return (
        <>
          <GlassCube position="prism" />
          <span className="feature-scene__orb feature-scene__orb--about" />
        </>
      );
    case 'resume':
      return (
        <>
          <span className="feature-scene__sheet feature-scene__sheet--back feature-scene__motion" />
          <span className="feature-scene__sheet feature-scene__sheet--middle feature-scene__motion" />
          <span className="feature-scene__sheet feature-scene__sheet--front feature-scene__motion" />
        </>
      );
    default:
      return (
        <>
          {['back', 'middle', 'front'].map((layer) => (
            <span className={`feature-scene__panel feature-scene__panel--${layer} feature-scene__motion`} key={layer}>
              <span className="feature-scene__panel-light feature-scene__motion" />
            </span>
          ))}
        </>
      );
  }
}

export default function FeatureScene({ variant = 'projects', className = '' }) {
  const sceneRef = useRef<HTMLDivElement>(null);
  const sceneVariant = variants.has(variant) ? variant : 'projects';

  useEffect(() => {
    const element = sceneRef.current;
    if (!element) return;
    let inViewport = false;
    let disposed = false;
    const updateVisibility = () => {
      if (!disposed) {
        element.dataset.visible = String(inViewport && !document.hidden);
      }
    };
    const observer =
      typeof IntersectionObserver === 'undefined'
        ? null
        : new IntersectionObserver(
            ([entry]) => {
              inViewport = entry.isIntersecting && entry.intersectionRatio >= 0.1;
              updateVisibility();
            },
            { threshold: 0.1 },
          );

    // Without IntersectionObserver the sculpture remains visible but static.
    observer?.observe(element);
    document.addEventListener('visibilitychange', updateVisibility);
    return () => {
      disposed = true;
      observer?.disconnect();
      document.removeEventListener('visibilitychange', updateVisibility);
      element.dataset.visible = 'false';
    };
  }, []);

  return (
    <div
      className={`feature-scene feature-scene--${sceneVariant} ${className}`.trim()}
      ref={sceneRef}
      aria-hidden="true"
      data-visible="false"
    >
      <span className="feature-scene__ground" />
      <span className="feature-scene__float">
        <span className="feature-scene__geometry">
          <Sculpture variant={sceneVariant} />
        </span>
      </span>
    </div>
  );
}
