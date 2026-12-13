import { Link } from 'react-router-dom';
import { contributions, verifiedAt } from '../data/portfolio';
import Glyph from './Glyph';
import FeatureScene from './FeatureScene';
import ContinuousFlow from './ContinuousFlow';
import '../styles/home-contributions.css';

const selectedMerged = contributions
  .filter((item) => item.merged && item.state === 'closed' && item.mergedAt)
  .slice(0, 3);

const contributionSteps = [
  { id: 'change', label: 'Propose change' },
  { id: 'review', label: 'Code review' },
  { id: 'contribute', label: 'Contribution' },
];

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
        <div className="home-contributions-heading has-feature-scene">
          <div>
            <p className="section-kicker">OPEN SOURCE</p>
            <h2 id="home-contributions-title">Beyond my own projects.</h2>
            <p className="home-contributions-intro">
              Selected merged pull requests, linked to the original changes.
            </p>
          </div>
          <Link className="text-link" to="/open-source">
            Explore open-source work
          </Link>
          <FeatureScene variant="open-source" className="feature-scene-section" />
        </div>

        <div className="home-contribution-body">
          <ContinuousFlow
            steps={contributionSteps}
            label="Working in the open"
            compact
            className="home-contribution-flow"
          />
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
