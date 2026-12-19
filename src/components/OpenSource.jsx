import { useState } from 'react';
import { contributions, verifiedAt } from '../data/portfolio';
import Glyph from './Glyph';

const displayDate = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
});

// An illustration of the page-boundary decision in docling-parse #519.
// The slider and drawing share one horizontal coordinate system.
function PageBoundsDemo() {
  const [x, move] = useState(186);
  const left = 80.5;
  const right = 219.5;
  const width = 48;
  const outside = x + width < left || x > right;
  const inside = x > left && x + width < right;
  const status = outside ? 'The shape is entirely outside the page.'
    : inside ? 'The whole shape is on the page.' : 'Part of the shape still overlaps the page.';
  return (
    <figure className="bounds-demo">
      <figcaption>How Docling Parse #519 works</figcaption>
      <svg viewBox="0 0 300 138" fill="none" aria-hidden="true">
        <path d="M1 67H299" stroke="#477277" strokeDasharray="2 6" />
        <rect x={left} width={right - left} y="6" height="126" fill="#0d2936" stroke="#97bfce" rx="3" />
        <path d="M97 29h41m-41 11h85m-85 63h105m-105 10h69" stroke="#477885" strokeWidth="3" />
        <rect x={x} width={width} y="50" height="34" rx="3" strokeWidth="2"
          fill={outside ? '#ffcc8a24' : '#99f8d74a'} stroke={outside ? '#ffcf92' : '#99f8d7'}
          strokeDasharray={outside ? '4 3' : undefined} />
      </svg>
      <label htmlFor="shape-x">Move the shape across the PDF page</label>
      <input type="range" id="shape-x" min="2" max="250" value={x}
        onChange={event => move(event.target.valueAsNumber)} aria-valuetext={status} />
      <output htmlFor="shape-x"><b>{outside ? 'Discard.' : 'Keep.'}</b> {status}</output>
    </figure>
  );
}

function Contribution({ item }) {
  return (
    <article className="pr-row" data-depth-card="contribution">
      <div className={'pr-icon ' + (item.merged ? 'is-merged' : 'is-open')}>
        <Glyph name={item.merged ? 'merge' : 'branch'} size={22} />
      </div>
      <div className="pr-copy">
        <div className="pr-meta">
          <span>{item.label}</span>
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.label + ' pull request ' + item.number}
          >
            #{item.number}
          </a>
        </div>
        <h4>
          <a href={item.url} target="_blank" rel="noopener noreferrer">
            {item.title}
          </a>
        </h4>
        <p>{item.summary}</p>
        {item.mergedAt && <time dateTime={item.mergedAt}>{displayDate.format(new Date(item.mergedAt))}</time>}
      </div>
      <span
        className={
          'status-pill ' + (item.merged ? 'status-merged' : 'status-open')
        }
      >
        {item.merged ? 'Merged' : 'Open'}
      </span>
    </article>
  );
}
export default function OpenSource() {
  const merged = contributions.filter((item) => item.merged);
  const pending = contributions.filter((item) => !item.merged);
  return (
    <section
      className="section open-source-section"
      id="open-source"
      aria-labelledby="oss-title"
    >
      <div className="shell oss-grid">
        <div className="oss-intro">
          <p className="section-kicker">OPEN SOURCE</p>
          <h2 id="oss-title">
            Pull request <em>log.</em>
          </h2>
          <p>Try the page boundary fix below, or open a pull request to read the review.</p>
          <PageBoundsDemo />
          <a
            className="text-link"
            href="https://github.com/kamran-nizamani"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Glyph name="github" size={17} /> Explore my GitHub
          </a>
          <p className="verification-note">
            Status checked <time dateTime={verifiedAt}>{displayDate.format(new Date(verifiedAt))}</time>.
          </p>
        </div>
        <div className="oss-list">
          <div className="pr-group-heading">
            <h3>Merged contributions</h3>
            <span>{merged.length} PRs</span>
          </div>
          {merged.map((item) => (
            <Contribution key={item.id} item={item} />
          ))}
          <div className="pr-group-heading pending-heading">
            <h3>Open &amp; in review</h3>
            <span>{pending.length} PR</span>
          </div>
          {pending.map((item) => (
            <Contribution key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
