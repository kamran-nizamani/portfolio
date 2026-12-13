import { contributions, verifiedAt } from '../data/portfolio';
import Glyph from './Glyph';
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
            Small changes.
            <br />
            Shared impact<span className="accent-text">.</span>
          </h2>
          <p>
            I contribute fixes and improvements to tools I learn from and build
            with.
          </p>
          <div className="oss-count">
            <strong>{merged.length}</strong>
            <span>
              selected merged
              <br />
              pull requests
            </span>
          </div>
          <a
            className="text-link"
            href="https://github.com/kamran-nizamani"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Glyph name="github" size={17} /> Explore my GitHub
          </a>
          <p className="verification-note">
            Status checked <time dateTime={verifiedAt}>13 December 2026</time>.
            These are selected contributions.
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
