import { useRef } from 'react';
import { Link } from 'react-router-dom';
import Glyph from './Glyph';
import { featuredProjects, moreProjects } from '../data/portfolio';
import { skillGroups, skillEvidence } from '../data/experiences';

const projects = Object.fromEntries(
  [...featuredProjects, ...moreProjects].map((project) => [
    project.id,
    project,
  ]),
);

export default function Skills({ selectedSkill, onSelectSkill }) {
  const buttons = useRef({});
  const evidence = skillEvidence[selectedSkill];

  function clearSelection() {
    onSelectSkill(null);
    buttons.current[selectedSkill]?.focus();
  }

  return (
    <section
      className="section skills-section"
      id="skills"
      aria-labelledby="skills-title"
    >
      <div className="shell">
        <div className="section-heading compact">
          <div>
            <p className="section-kicker">THE TOOLKIT</p>
            <h2 id="skills-title">From technology to real work.</h2>
          </div>
          <p>
            Select a technology to explore its implementation and my
            contribution.
          </p>
        </div>
        <div className="skills-grid interactive-skills">
          {skillGroups.map((group) => (
            <section
              className="skill-group"
              data-depth-card="skill"
              key={group.id}
              aria-labelledby={`skills-${group.id}`}
            >
              <Glyph name={group.icon} size={23} />
              <h3 id={`skills-${group.id}`}>{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>
                    <button
                      ref={(element) => {
                        buttons.current[item] = element;
                      }}
                      type="button"
                      className="skill-choice"
                      aria-pressed={selectedSkill === item}
                      aria-controls="skill-evidence"
                      onClick={() =>
                        onSelectSkill(selectedSkill === item ? null : item)
                      }
                    >
                      <span>{item}</span>
                      <span className="skill-choice-mark" aria-hidden="true">
                        {selectedSkill === item ? '−' : '+'}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <p className="sr-only" role="status">
          {evidence
            ? `${evidence.entries.length} project ${evidence.entries.length === 1 ? 'example' : 'examples'} for ${selectedSkill}.`
            : 'Choose a technology to see project evidence.'}
        </p>
        <div
          className={'skill-evidence' + (evidence ? ' is-selected' : '')}
          id="skill-evidence"
          aria-labelledby="skill-evidence-title"
        >
          {evidence ? (
            <>
              <div className="skill-evidence-heading">
                <div>
                  <p className="section-kicker">PROJECT EVIDENCE</p>
                  <h3 id="skill-evidence-title">{selectedSkill} in practice</h3>
                  <p>{evidence.summary}</p>
                </div>
                <button
                  type="button"
                  className="text-button"
                  onClick={clearSelection}
                >
                  <Glyph name="close" size={15} /> Clear selection
                </button>
              </div>
              <div
                className={
                  'skill-evidence-grid' +
                  (evidence.entries.length === 1 ? ' single-example' : '')
                }
              >
                {evidence.entries.map((entry) => {
                  const project = projects[entry.projectId];
                  return (
                    <article className="skill-example" data-depth-card="skill" key={entry.projectId}>
                      <img
                        src={project.image}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        width="1363"
                        height="936"
                      />
                      <div className="skill-example-body">
                        <p className="case-eyebrow">{project.category}</p>
                        <h4>{project.name}</h4>
                        <p>{entry.description}</p>
                        <div className="skill-example-role">
                          <span>My contribution</span>
                          <p>{project.contribution}</p>
                        </div>
                        {project.notice && (
                          <p className="skill-example-notice">
                            {project.notice}
                          </p>
                        )}
                        <div className="skill-example-actions">
                          <Link
                            className="button button-secondary button-small"
                            to={`/projects/${project.id}`}
                            aria-label={`Explore ${project.name} from ${selectedSkill}`}
                          >
                            <Glyph name="layers" size={16} /> View project
                          </Link>
                          <a
                            className="source-link"
                            href={entry.source.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${selectedSkill} evidence: ${entry.source.label}`}
                          >
                            <Glyph name="code" size={15} /> View evidence
                          </a>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </>
          ) : (
            <div className="skill-evidence-empty">
              <span className="skill-empty-icon">
                <Glyph name="code" size={25} />
              </span>
              <div>
                <h3 id="skill-evidence-title">
                  Pick a technology. See it in a project.
                </h3>
                <p>
                  Explore the source, understand the implementation, and see the
                  part I contributed.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
