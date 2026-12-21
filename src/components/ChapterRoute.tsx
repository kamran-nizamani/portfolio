import { useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Glyph from './Glyph';

const chapters: [string, string, string, number, number][] = [
  ['/', 'Home', 'Kamran Khan', 8, 64],
  ['/about', 'About', 'Sukkur & my studies', 20, 33],
  ['/projects', 'Projects', 'Software I’ve built', 34, 51],
  ['/research', 'Research', 'AmanatVote', 43, 19],
  ['/open-source', 'Open source', 'Pull requests', 55, 40],
  ['/experience', 'Experience', 'Engineering work', 64, 71],
  ['/skills', 'Skills', 'Tools in use', 80, 49],
  ['/contact', 'Contact', 'Work with me', 92, 20],
];
const points = chapters.map(([, , , x, y]) => [x, y].join(',')).join(' ');
const number = (value: number) => String(value).padStart(2, '0');

function Compass() {
  return <svg viewBox="0 0 36 36" width="28" height="28" fill="none" stroke="currentColor" aria-hidden="true">
    <circle cx="18" cy="18" r="13" strokeOpacity=".65" />
    <path d="M18 1v6m0 22v6M1 18h6m22 0h6" />
    <path d="m26 10-5 11-11 5 5-11z" /><path fill="currentColor" d="m26 10-5 11-6-6z" />
  </svg>;
}

export default function ChapterRoute() {
  const chart = useRef<HTMLDialogElement>(null);
  const { pathname } = useLocation();
  const current = chapters.findIndex(([path]) => path === (pathname.replace(/\/+$/, '').toLowerCase() || '/'));
  if (current < 0) return null;
  const [next, nextName] = chapters[(current + 1) % chapters.length];

  return (
    <div className="chapter-route">
      <button type="button" className="map-launch" aria-haspopup="dialog" onClick={() => chart.current?.showModal()}>
        <Compass /> Star map <span>{number(current + 1)} / {number(chapters.length)}</span>
      </button>
      <nav aria-label="Portfolio chapters" className="route-trace">
        {chapters.map(([url, name], i) => (
          <Link key={url} to={url} aria-label={name} aria-current={current === i ? 'page' : undefined}>
            <span aria-hidden="true">{name}</span>
          </Link>
        ))}
      </nav>
      <Link className="chapter-next" to={next}>
        <span>{next === '/' ? 'Back to' : 'Next'}</span> {nextName}
        <Glyph name="arrowUpRight" size={18} />
      </Link>
      <dialog ref={chart} className="star-chart" aria-labelledby="chart-title" data-lenis-prevent
        onClick={event => { if (event.target === event.currentTarget) chart.current?.close(); }}>
        <div className="chart-sky">
          <div className="chart-heading">
            <h2 id="chart-title">Star <em>map</em></h2>
            <button type="button" aria-label="Close star map" onClick={() => chart.current?.close()}><Glyph name="close" /></button>
          </div>
          <nav className="chart-links" aria-label="Star map">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <polyline points={points} fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            </svg>
            {chapters.map(([url, name, note, x, y], i) => (
              <Link key={url} to={url} aria-current={current === i ? 'page' : undefined}
                style={{ left: x + '%', top: y + '%' }} onClick={() => chart.current?.close()}>
                <b aria-hidden="true">{number(i + 1)}</b><strong>{name}</strong><span>{note}</span>
              </Link>
            ))}
          </nav>
          <div className="chart-extras">
            <Link to="/resume">Résumé</Link><Link to="/learning">Coursework</Link><Link to="/apply">Work with me</Link>
          </div>
        </div>
      </dialog>
    </div>
  );
}
