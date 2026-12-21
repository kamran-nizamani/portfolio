import type { SkillSelection } from '../types';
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

export default function Skills({ selectedSkill, onSelectSkill }: SkillSelection) {
  const buttons = useRef<Record<string, HTMLButtonElement | null>>({});
  const evidence = selectedSkill ? skillEvidence[selectedSkill as keyof typeof skillEvidence] : undefined;
  const panel = useRef<HTMLDivElement>(null);

  function choose(item: string) {
    if (selectedSkill === item) {
      clearSelection();
      return;
    }
    onSelectSkill(item);
    requestAnimationFrame(() => {
      const node = panel.current;
      if (node && node.getBoundingClientRect().top > window.innerHeight - 175) {
        node.scrollIntoView({ block: 'start', behavior: 'instant' });
        node.focus({ preventScroll: true });
      }
    });
  }

  function clearSelection() {
    onSelectSkill(null);
    if (selectedSkill) buttons.current[selectedSkill]?.focus();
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
            <p className="section-kicker">TECHNOLOGIES</p>
            <h2 id="skills-title">Inside the <em>code.</em></h2>
          </div>
          <p>Project examples and source files by technology.</p>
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
                      onClick={() => choose(item)}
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
          ref={panel}
          tabIndex={-1}
          hidden={!evidence}
          aria-labelledby={evidence ? 'skill-evidence-title' : undefined}
        >
          {evidence && (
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
                  <Glyph name="close" size={15} /> Clear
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
                      {project.image && <img
                        src={project.image}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        width="1363"
                        height="936"
                      />}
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
                            <Glyph name="code" size={15} /> Source file
                          </a>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
