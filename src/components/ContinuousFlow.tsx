import { useEffect, useId, useRef } from 'react';
import '../styles/continuous-flow.css';

const layouts: Record<number, {points: number[][]; paths: string[]}> = {
  3: {
    points: [[76, 60], [284, 60], [180, 180]],
    paths: ['M 76 60 H 284', 'M 284 60 V 152 Q 284 180 256 180 H 180'],
  },
  4: {
    points: [[76, 60], [284, 60], [284, 180], [76, 180]],
    paths: ['M 76 60 H 284', 'M 284 60 V 180', 'M 284 180 H 76'],
  },
};

export default function ContinuousFlow({
  steps = [],
  label = 'Workflow',
  compact = false,
  className = '',
}: { steps?: {id?: string; label: string}[]; label?: string; compact?: boolean; className?: string }) {
  const flowRef = useRef<HTMLElement>(null);
  const captionId = useId();
  const validSteps =
    Array.isArray(steps) &&
    (steps.length === 3 || steps.length === 4) &&
    steps.every((step) => typeof step?.label === 'string' && step.label.trim());

  useEffect(() => {
    const element = flowRef.current;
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

    // A static diagram remains readable when visibility observation is unavailable.
    observer?.observe(element);
    document.addEventListener('visibilitychange', updateVisibility);
    return () => {
      disposed = true;
      observer?.disconnect();
      document.removeEventListener('visibilitychange', updateVisibility);
      element.dataset.visible = 'false';
    };
  }, [validSteps]);

  if (!validSteps) return null;
  const layout = layouts[steps.length];

  return (
    <figure
      ref={flowRef}
      className={[
        'continuous-flow',
        `continuous-flow--${steps.length}`,
        compact && 'continuous-flow--compact',
        className,
      ].filter(Boolean).join(' ')}
      aria-labelledby={`${captionId}-label`}
      aria-describedby={`${captionId}-sequence`}
      data-visible="false"
    >
      <figcaption className="continuous-flow__caption">
        <span className="continuous-flow__label" id={`${captionId}-label`}>
          {label}
        </span>
        <ol className="continuous-flow__sequence" id={`${captionId}-sequence`}>
          {steps.map((step, index) => <li key={step.id ?? index}>{step.label}</li>)}
        </ol>
      </figcaption>

      <div className="continuous-flow__stage" aria-hidden="true">
        <svg
          className="continuous-flow__connections"
          viewBox="0 0 360 240"
          preserveAspectRatio="none"
          focusable="false"
        >
          {layout.paths.map((path, index) => (
            <g key={path} style={{ '--flow-delay': `${(index * 8) / steps.length}s` }}>
              <path className="continuous-flow__track" d={path} />
              <path
                className="continuous-flow__signal continuous-flow__signal--halo"
                d={path}
                pathLength="100"
              />
              <path
                className="continuous-flow__signal continuous-flow__signal--core"
                d={path}
                pathLength="100"
              />
            </g>
          ))}
        </svg>

        {steps.map((step, index) => (
          <div
            className="continuous-flow__node"
            key={step.id ?? index}
            style={{
              '--flow-x': `${(layout.points[index][0] / 360) * 100}%`,
              '--flow-y': `${(layout.points[index][1] / 240) * 100}%`,
              '--flow-delay': `${(index * 8) / steps.length}s`,
            }}
          >
            <div className="continuous-flow__tile">
              <span className="continuous-flow__number">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="continuous-flow__node-label">{step.label}</span>
            </div>
          </div>
        ))}
      </div>
    </figure>
  );
}
