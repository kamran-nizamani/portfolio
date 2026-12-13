import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import '../styles/home-network.css';

const cubeFaces = ['front', 'back', 'right', 'left', 'top', 'bottom'];
const areas = [
  {
    id: 'full-stack', label: 'Full-stack', to: '/projects', shape: 'cube',
    color: '82, 133, 123', point: [300, 52], mobile: [180, 48],
    path: 'M 300 240 C 285 180 318 120 300 52',
    mobilePath: 'M 180 260 C 170 190 193 110 180 48',
  },
  {
    id: 'applied-ai', label: 'Applied AI', to: '/projects?focus=ai', shape: 'diamond',
    color: '105, 121, 171', point: [496, 172], mobile: [284, 140],
    path: 'M 300 240 C 375 210 430 200 496 172',
    mobilePath: 'M 180 260 C 225 220 267 190 284 140',
  },
  {
    id: 'developer-tools', label: 'Developer tools', to: '/projects?focus=tools', shape: 'cube',
    color: '140, 116, 163', point: [432, 394], mobile: [270, 370],
    path: 'M 300 240 C 360 280 388 340 432 394',
    mobilePath: 'M 180 260 C 220 300 250 330 270 370',
  },
  {
    id: 'open-source', label: 'Open source', to: '/open-source', shape: 'diamond',
    color: '163, 135, 79', point: [168, 394], mobile: [90, 370],
    path: 'M 300 240 C 240 285 207 340 168 394',
    mobilePath: 'M 180 260 C 140 300 108 330 90 370',
  },
  {
    id: 'research', label: 'Research', to: '/research', shape: 'diamond',
    color: '100, 139, 103', point: [104, 172], mobile: [76, 140],
    path: 'M 300 240 C 230 215 172 200 104 172',
    mobilePath: 'M 180 260 C 135 220 93 190 76 140',
  },
];

function Polyhedron({ shape = 'cube' }) {
  return (
    <span className="home-network__float">
      {shape === 'diamond' ? (
        <span className="home-network__solid home-network__diamond">
          {['upper', 'lower'].flatMap((half) =>
            [0, 90, 180, 270].map((angle) => (
              <span
                key={`${half}-${angle}`}
                className={`home-network__triangle home-network__triangle--${half}`}
                style={{ '--face-angle': `${angle}deg` }}
              />
            )),
          )}
        </span>
      ) : (
        <span className="home-network__solid home-network__cube">
          {cubeFaces.map((face) => (
            <span className={`home-network__face home-network__face--${face}`} key={face} />
          ))}
        </span>
      )}
    </span>
  );
}

function Connections({ mobile = false }) {
  return (
    <svg
      className={`home-network__connections home-network__connections--${mobile ? 'mobile' : 'desktop'}`}
      viewBox={mobile ? '0 0 360 480' : '0 0 600 480'}
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      {areas.map((area, index) => (
        <g key={area.id} style={{ '--network-color': area.color, '--network-delay': `${-index * 1.35}s` }}>
          <path className="home-network__track" d={mobile ? area.mobilePath : area.path} />
          <path className="home-network__signal home-network__signal--halo" d={mobile ? area.mobilePath : area.path} pathLength="100" />
          <path className="home-network__signal home-network__signal--core" d={mobile ? area.mobilePath : area.path} pathLength="100" />
        </g>
      ))}
    </svg>
  );
}

export default function HomeNetwork() {
  const networkRef = useRef(null);
  const diagramRef = useRef(null);

  useEffect(() => {
    const element = networkRef.current;
    const diagram = diagramRef.current;
    if (!element || !diagram) return;
    let inViewport = false;
    let disposed = false;
    const updateVisibility = () => {
      if (!disposed) element.dataset.visible = String(inViewport && !document.hidden);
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
    // The network stays static and all links work without visibility observation.
    observer?.observe(diagram);
    document.addEventListener('visibilitychange', updateVisibility);
    return () => {
      disposed = true;
      observer?.disconnect();
      document.removeEventListener('visibilitychange', updateVisibility);
      element.dataset.visible = 'false';
    };
  }, []);

  return (
    <section
      id="work-network"
      className="home-network"
      aria-labelledby="work-network-title"
      ref={networkRef}
      data-visible="false"
    >
      <div className="shell home-network__layout">
        <div className="home-network__copy">
          <p className="home-network__eyebrow">Connected through the work</p>
          <h2 id="work-network-title">Where my work connects.</h2>
          <p className="home-network__intro">
            I build across interfaces, APIs and AI integrations, and keep learning
            through open-source contributions and academic research prototypes.
            Explore the projects and evidence behind each area.
          </p>
        </div>

        <figure className="home-network__figure" aria-labelledby="work-network-caption">
          <div className="home-network__diagram" ref={diagramRef}>
            <span className="home-network__orbit home-network__orbit--outer" aria-hidden="true" />
            <span className="home-network__orbit home-network__orbit--inner" aria-hidden="true" />
            <Connections />
            <Connections mobile />
            <div className="home-network__hub" aria-hidden="true">
              <span className="home-network__ground" />
              <Polyhedron />
            </div>
            <ul className="home-network__nodes" aria-label="Explore areas of work" role="list">
              {areas.map((area, index) => (
                <li
                  key={area.id}
                  className={`home-network__node home-network__node--${area.shape}`}
                  style={{
                    '--network-color': area.color,
                    '--network-x': `${(area.point[0] / 600) * 100}%`,
                    '--network-y': `${(area.point[1] / 480) * 100}%`,
                    '--network-mobile-x': `${(area.mobile[0] / 360) * 100}%`,
                    '--network-mobile-y': `${(area.mobile[1] / 480) * 100}%`,
                    '--network-delay': `${-index * 1.35}s`,
                    '--network-turn-duration': `${25 + index * 3}s`,
                  }}
                >
                  <Link className="home-network__link" to={area.to}>
                    <span className="home-network__satellite" aria-hidden="true">
                      <span className="home-network__ground" />
                      <Polyhedron shape={area.shape} />
                    </span>
                    <span className="home-network__label">{area.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <figcaption className="home-network__caption" id="work-network-caption">
            Choose an area to explore
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
