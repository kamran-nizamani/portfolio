import type { Project, Experience } from '../types';
import { useRef, useState } from 'react';
import Glyph from './Glyph';
import ContinuousFlow from './ContinuousFlow';
import { getProjectFlow } from '../data/featureFlows';

function SourceLink({ source, children }: { source: {url: string; label: string}; children?: React.ReactNode }) {
  return (
    <a
      className="source-link"
      href={source.url}
      target="_blank"
      rel="noopener noreferrer"
    >
      <Glyph name="code" size={15} />
      {children || source.label}
    </a>
  );
}

function WorkflowTabs({ project, steps, standalone }: {project: Project; steps: Experience["steps"]; standalone: boolean}) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const prefix = `workflow-${project.id}`;
  const SectionHeading = standalone ? 'h2' : 'h4';
  const ItemHeading = standalone ? 'h3' : 'h5';

  function navigate(event: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    let next;
    if (event.key === 'ArrowRight') next = (index + 1) % steps.length;
    else if (event.key === 'ArrowLeft')
      next = (index - 1 + steps.length) % steps.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = steps.length - 1;
    else return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <section className="workflow" aria-labelledby={`${prefix}-heading`}>
      <div className="workflow-heading">
        <SectionHeading className="case-section-title" id={`${prefix}-heading`}>
          How it works
        </SectionHeading>
        <span>Explore each step</span>
      </div>
      <div
        className="workflow-tabs"
        role="tablist"
        aria-orientation="horizontal"
        aria-label={`${project.name} implementation steps`}
      >
        {steps.map((step, index) => (
          <button
            key={step.id}
            ref={(element) => {
              tabs.current[index] = element;
            }}
            type="button"
            role="tab"
            id={`${prefix}-tab-${step.id}`}
            aria-selected={active === index}
            aria-controls={`${prefix}-panel-${step.id}`}
            tabIndex={active === index ? 0 : -1}
            onClick={() => setActive(index)}
            onFocus={() => setActive(index)}
            onKeyDown={(event) => navigate(event, index)}
          >
            <span className="workflow-number" aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span>{step.label}</span>
          </button>
        ))}
      </div>
      {steps.map((step, index) => (
        <div
          key={step.id}
          className="workflow-panel"
          role="tabpanel"
          id={`${prefix}-panel-${step.id}`}
          aria-labelledby={`${prefix}-tab-${step.id}`}
          hidden={active !== index}
          tabIndex={0}
        >
          <div className="workflow-explanation">
            <p className="case-eyebrow">
              Step {index + 1} of {steps.length}
            </p>
            <ItemHeading className="case-item-title">{step.title}</ItemHeading>
            <p>{step.description}</p>
            <SourceLink source={step.source}>
              Read this implementation
            </SourceLink>
          </div>
          <dl className="workflow-io">
            <div>
              <dt>Input</dt>
              <dd>{step.input}</dd>
            </div>
            <div>
              <dt>Output</dt>
              <dd>{step.output}</dd>
            </div>
          </dl>
        </div>
      ))}
      <p className="workflow-caption">
        A walkthrough of the implementation. Select a step to read its source.
      </p>
    </section>
  );
}

export default function ProjectExperience({
  project,
  experience,
  onDiscussProject,
  standalone = false,
}: {project: Project; experience: Experience; onDiscussProject?: (id: string) => void; standalone?: boolean}) {
  if (!experience) return null;
  const SectionHeading = standalone ? 'h2' : 'h4';
  const ItemHeading = standalone ? 'h3' : 'h5';
  const content = (
    <div className="case-study-content">
      <div
        className={
          'case-overview' + (standalone ? ' case-overview-standalone' : '')
        }
      >
        {!standalone && (
          <section>
            <SectionHeading className="case-section-title">
              The problem
            </SectionHeading>
            <p>{project.problem}</p>
          </section>
        )}
        <section>
          <SectionHeading className="case-section-title">
            {standalone ? 'Implementation overview' : 'The implementation'}
          </SectionHeading>
          <p>{experience.overview}</p>
        </section>
      </div>
      {project.notice && !standalone && (
        <p className="case-notice">
          <Glyph name="database" size={18} />
          <span>{project.notice}</span>
        </p>
      )}
      <ContinuousFlow
        {...getProjectFlow(project)}
        className="project-experience-flow"
      />
      <WorkflowTabs
        project={project}
        steps={experience.steps}
        standalone={standalone}
      />
      <div className="case-study-grid">
        <section
          className="case-decisions"
          aria-labelledby={`${project.id}-decisions-title`}
        >
          <SectionHeading
            className="case-section-title"
            id={`${project.id}-decisions-title`}
          >
            Design choices &amp; trade-offs
          </SectionHeading>
          {experience.decisions.map((decision) => (
            <div className="case-decision" key={decision.title}>
              <ItemHeading className="case-item-title">
                {decision.title}
              </ItemHeading>
              <p>{decision.detail}</p>
              <SourceLink source={decision.source} />
            </div>
          ))}
        </section>
        <div className="case-proof">
          {!standalone && (
            <section aria-labelledby={`${project.id}-role-title`}>
              <SectionHeading
                className="case-section-title"
                id={`${project.id}-role-title`}
              >
                My contribution
              </SectionHeading>
              <p>{project.contribution}</p>
            </section>
          )}
          <section aria-labelledby={`${project.id}-scope-title`}>
            <SectionHeading
              className="case-section-title"
              id={`${project.id}-scope-title`}
            >
              Scope &amp; limitations
            </SectionHeading>
            <p>{project.scope}</p>
          </section>
          <section aria-labelledby={`${project.id}-evidence-title`}>
            <SectionHeading
              className="case-section-title"
              id={`${project.id}-evidence-title`}
            >
              Evidence you can inspect
            </SectionHeading>
            <ul className="case-evidence-list">
              {experience.evidence.map((item) => (
                <li key={item.url}>
                  <a href={item.url} target="_blank" rel="noopener noreferrer">
                    <span>{item.label}</span>
                    <span className="evidence-kind">{item.kind}</span>
                    <Glyph name="code" size={15} />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
      {onDiscussProject && (
        <div className="case-study-footer">
          <div>
            <strong>Have a related idea?</strong>
            <p>Start a conversation with this project as context.</p>
          </div>
          <button
            type="button"
            className="button button-secondary"
            onClick={() => onDiscussProject(project.id)}
            aria-label={`Discuss ${project.name} from case study`}
          >
            <Glyph name="mail" size={18} /> Discuss this project
          </button>
        </div>
      )}
    </div>
  );

  if (standalone) {
    return (
      <div
        className="project-experience project-experience-standalone"
        id={`case-study-${project.id}`}
      >
        {content}
      </div>
    );
  }

  return (
    <details className="project-experience" id={`case-study-${project.id}`}>
      <summary aria-label={`${project.name}: how it works and case study`}>
        <span className="experience-summary-title">
          <Glyph name="layers" size={19} /> How it works &amp; case study
        </span>
        <span className="experience-summary-meta">
          Process · decisions · evidence
        </span>
        <Glyph name="chevron" size={18} />
      </summary>
      {content}
    </details>
  );
}
