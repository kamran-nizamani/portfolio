import { Link } from 'react-router-dom';
import PageFrame from './PageFrame';
import { contributions, featuredProjects, verifiedAt } from '../data/portfolio';
import { skillGroups } from '../data/experiences';
import { siteUrl } from '../data/routes';
import { CONTACT_EMAIL } from '../lib/contact';
import '../styles/profile-pages.css';

const mergedContributions = contributions.filter(
  (item) => item.merged && item.state === 'closed' && item.mergedAt,
);
const dateFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

export default function Resume() {
  return (
    <PageFrame
      name="Résumé"
      className="resume-page"
      title="Kamran Khan"
      description="Full-Stack Developer · Computer Science student"
    >
      <div className="shell resume-content">
        <div className="resume-toolbar">
          <div className="resume-toolbar-actions">
            <a
              className="button button-primary"
              href="/Kamran-Khan-Resume.pdf"
              download="Kamran-Khan-Resume.pdf"
            >
              Download Resume
            </a>
            <Link className="button button-secondary" to="/contact">
              Contact me
            </Link>
            <button
              type="button"
              className="resume-print-action"
              onClick={() => window.print()}
            >
              Print / save PDF
            </button>
          </div>
          <p>Print / save PDF opens your browser’s print dialog.</p>
        </div>

        <article className="resume-document" data-depth-card="resume" aria-label="Kamran Khan résumé">
          <header className="resume-profile">
            <p className="resume-summary">
              Computer Science student at Sukkur IBA University and a
              Full-Stack Developer interested in AI engineering, developer
              tools, and practical software systems.
            </p>
            <address className="resume-contact-links">
              <span>Sukkur, Pakistan</span>
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              <a
                href="https://github.com/kamran-nizamani"
                target="_blank"
                rel="noopener noreferrer"
              >
                github.com/kamran-nizamani
              </a>
              <a href={siteUrl}>{siteUrl.replace('https://', '')}</a>
            </address>
            <p className="resume-availability">
              Open to internships and collaborations · Open to remote opportunities
            </p>
          </header>

          <section className="resume-section" aria-labelledby="resume-education-title">
            <h2 id="resume-education-title">Education</h2>
            <div className="resume-entry">
              <div className="resume-entry-heading">
                <h3>B.S. Computer Science</h3>
                <p className="resume-meta">2023–2027 · Expected graduation</p>
              </div>
              <p>Sukkur IBA University · Sukkur, Pakistan</p>
            </div>
          </section>

          <section className="resume-section" aria-labelledby="resume-skills-title">
            <div className="resume-section-heading">
              <h2 id="resume-skills-title">Technical skills</h2>
              <Link className="resume-navigation-link" to="/skills">
                Explore project evidence
              </Link>
            </div>
            <dl className="resume-skills">
              {skillGroups.map((group) => (
                <div key={group.id}>
                  <dt>{group.title}</dt>
                  <dd>{group.items.join(' · ')}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="resume-section" aria-labelledby="resume-projects-title">
            <div className="resume-section-heading">
              <h2 id="resume-projects-title">Selected projects</h2>
              <Link className="resume-navigation-link" to="/projects">
                Explore the projects
              </Link>
            </div>
            <div className="resume-projects">
              {featuredProjects.map((project) => (
                <article className="resume-entry" key={project.id}>
                  <div className="resume-entry-heading">
                    <h3>
                      <Link to={`/projects/${project.id}`}>{project.name}</Link>
                    </h3>
                    {project.team && <span className="resume-meta">Team project</span>}
                  </div>
                  <p>{project.built}</p>
                  <p className="resume-contribution">
                    <strong>My contribution:</strong> {project.contribution}
                  </p>
                  <p className="resume-project-stack">{project.tags.join(' · ')}</p>
                  <a
                    className="resume-reference"
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {project.repo.replace('https://', '')}
                  </a>
                </article>
              ))}
            </div>
          </section>

          <section className="resume-section" aria-labelledby="resume-open-source-title">
            <div className="resume-section-heading">
              <h2 id="resume-open-source-title">Selected open-source contributions</h2>
              <Link className="resume-navigation-link" to="/open-source">
                View contributions
              </Link>
            </div>
            <ul className="resume-contribution-list" role="list">
              {mergedContributions.map((item) => (
                <li className="resume-entry" key={item.id}>
                  <div className="resume-entry-heading">
                    <h3>
                      <a href={item.url} target="_blank" rel="noopener noreferrer">
                        {item.label} #{item.number}
                      </a>
                    </h3>
                    <span className="resume-merge-date">
                      <span className="resume-merged">Merged</span>
                      <time dateTime={item.mergedAt}>
                        {dateFormat.format(new Date(item.mergedAt))}
                      </time>
                    </span>
                  </div>
                  <p>{item.summary}</p>
                </li>
              ))}
            </ul>
            <p className="resume-status-note">
              Contribution statuses checked{' '}
              <time dateTime={verifiedAt}>
                {dateFormat.format(new Date(`${verifiedAt}T00:00:00Z`))}
              </time>.
            </p>
          </section>
        </article>
      </div>
    </PageFrame>
  );
}
