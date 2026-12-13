import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageFrame from './PageFrame';
import { PreviewDialog, ProjectImage, Tags } from '../components/Projects';
import { moreProjects } from '../data/portfolio';
import '../styles/profile-pages.css';

const prototype = moreProjects.find((project) => project.id === 'amanatvote');
const interests = [
  {
    title: 'Language & meaning',
    description: 'Emotion-aware NLP and LLM integrations.',
  },
  {
    title: 'Media authenticity',
    description: 'Deepfake detection.',
  },
  {
    title: 'Explainable systems',
    description: 'Evaluation and document search.',
  },
];

export default function Research() {
  const [preview, setPreview] = useState(null);
  const limitations = prototype?.evidence.find((url) =>
    url.endsWith('/docs/LIMITATIONS.md'),
  );

  return (
    <PageFrame
      name="Research"
      className="research-page"
      title="Research & exploration."
      description="Academic interests in AI and data science, explored through practical software and carefully scoped prototypes."
    >
      <div className="shell research-content">
        {prototype && (
          <article
            className="research-prototype"
            data-depth-card="research"
            aria-labelledby="research-prototype-title"
          >
            <div className="research-prototype-intro">
              <p className="research-status">Academic research prototype</p>
              <h2 id="research-prototype-title">{prototype.name}</h2>
              <p className="research-problem">{prototype.problem}</p>
              <p className="research-implementation">{prototype.built}</p>
              <Tags items={prototype.tags} />
              <div className="research-actions">
                <Link
                  className="button button-primary"
                  to={`/projects/${prototype.id}`}
                >
                  Explore the prototype
                </Link>
                <a
                  className="button button-secondary"
                  href={prototype.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Source repository
                </a>
              </div>
            </div>

            <figure className="research-prototype-visual">
              <ProjectImage project={prototype} onPreview={setPreview} fullSize />
              <figcaption>
                {prototype.imageLabel} · Actual project screenshot
              </figcaption>
            </figure>

            <div className="research-prototype-notes">
              <section aria-labelledby="research-contribution-title">
                <h3 id="research-contribution-title">My contribution</h3>
                <p>{prototype.contribution}</p>
              </section>
              <section aria-labelledby="research-scope-title">
                <h3 id="research-scope-title">Scope &amp; limitations</h3>
                <p>{prototype.scope}</p>
                {limitations && (
                  <a
                    className="research-source-link"
                    href={limitations}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Read the documented limitations
                  </a>
                )}
              </section>
            </div>
          </article>
        )}

        <section
          className="research-interests"
          aria-labelledby="research-interests-title"
        >
          <div className="research-section-heading">
            <p className="section-kicker">ACADEMIC INTERESTS</p>
            <h2 id="research-interests-title">Questions I’m exploring.</h2>
            <p>
              My interests sit at the intersection of web development, AI,
              and data science.
            </p>
          </div>
          <div className="research-interest-grid">
            {interests.map((interest) => (
              <article className="research-interest" data-depth-card="research" key={interest.title}>
                <h3>{interest.title}</h3>
                <p>{interest.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          className="research-collaboration"
          data-depth-card="contact"
          aria-labelledby="research-collaboration-title"
        >
          <div>
            <h2 id="research-collaboration-title">Have a question to explore?</h2>
            <p>Let’s discuss a research idea, a prototype, or a practical software problem.</p>
          </div>
          <Link className="button button-secondary" to="/contact">
            Discuss a collaboration
          </Link>
        </section>
      </div>

      {preview && (
        <PreviewDialog project={preview} onClose={() => setPreview(null)} />
      )}
    </PageFrame>
  );
}
