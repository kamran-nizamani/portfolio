import { Link } from 'react-router-dom';
import { contributions, verifiedAt } from '../data/portfolio';
import Glyph from './Glyph';
import '../styles/home-contributions.css';

const selectedMerged = contributions
  .filter((item) => item.merged && item.state === 'closed' && item.mergedAt)
  .slice(0, 3);

const checkedDate = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
}).format(new Date(`${verifiedAt}T00:00:00Z`));

export default function HomeContributions() {
  if (!selectedMerged.length) return null;

  return (
    <section
      className="section home-contributions"
      aria-labelledby="home-contributions-title"
    >
      <div className="shell">
        <div className="home-contributions-heading">
          <div>
            <p className="section-kicker">OPEN SOURCE</p>
            <h2 id="home-contributions-title">Changes that <em>merged.</em></h2>
            <p className="home-contributions-intro">
              From PDF page boundaries to image inputs in Transformers.
            </p>
          </div>
          <Link className="text-link" to="/open-source">
            All contributions
          </Link>
        </div>

        <div className="home-contribution-body">
          <ul className="home-contributions-list" role="list">
          {selectedMerged.map((item) => (
            <li key={item.id}>
              <a
                className="home-contribution-link"
                data-depth-card="contribution"
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="home-contribution-repository">
                  <h3>{item.label}</h3>
                  <span className="home-contribution-number">
                    Pull request #{item.number}
                  </span>
                </div>
                <p className="home-contribution-summary">{item.summary}</p>
                <span className="home-contribution-outcome">
                  <span className="home-contribution-merged">
                    <Glyph name="merge" size={15} /> Merged
                  </span>
                </span>
              </a>
            </li>
          ))}
          </ul>
        </div>

        <p className="home-contributions-checked">
          Status checked <time dateTime={verifiedAt}>{checkedDate}</time>.
        </p>
      </div>
    </section>
  );
}
