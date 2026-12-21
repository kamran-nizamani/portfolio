import type { Project } from '../types';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { featuredProjects } from '../data/portfolio';
import { getProjectFlow } from '../data/featureFlows';
import { ProjectImage, PreviewDialog } from './Projects';
import ContinuousFlow from './ContinuousFlow';
import Glyph from './Glyph';

const questions: Record<string, string> = {
  agentiq: 'What did the coding agent actually change?',
  repopilot: 'Which files explain a GitHub issue?',
  intelligentquery: 'Why did this document match my search?',
};

export default function ProjectStage() {
  const [current, select] = useState(featuredProjects[0]);
  const [preview, setPreview] = useState<Project | null>(null);
  return (
    <section className="shell project-stage" aria-labelledby="home-work-title">
      <div className="stage-top">
        <h2 id="home-work-title">Selected <em>projects.</em></h2>
        <Link className="text-link" to="/projects">All projects <Glyph name="arrowUpRight" size={17} /></Link>
      </div>
      <div className="stage-grid">
        <div className="stage-index" role="group" aria-label="Featured projects">
          {featuredProjects.map((project, i) =>
            <button key={project.id} type="button" aria-pressed={project.id === current.id}
              aria-controls="project-spread" onClick={() => select(project)}>
              <small>0{i + 1}</small>
              <span>{project.name}</span>
              <Glyph name="arrowUpRight" size={18} />
            </button>
          )}
        </div>
        <article id="project-spread" key={current.id} aria-labelledby="project-question">
          <div className="stage-frame" data-depth-card="preview">
            <ProjectImage project={current} onPreview={setPreview} />
          </div>
          <div className="stage-copy">
            <p className="section-kicker">{current.category}</p>
            <h3 id="project-question" aria-live="polite">{questions[current.id]}</h3>
            <p>{current.built}</p>
            {current.notice && <p className="project-limit">{current.notice}</p>}
            <Link className="text-link" to={'/projects/' + current.id}>
              Read the case study <Glyph name="arrowUpRight" size={17} />
            </Link>
            <details>
              <summary>Workflow <Glyph name="chevron" size={15} /></summary>
              <ContinuousFlow {...getProjectFlow(current)} compact />
            </details>
          </div>
        </article>
      </div>
      {preview && <PreviewDialog project={preview} onClose={() => setPreview(null)} />}
    </section>
  );
}
