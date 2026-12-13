import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { featuredProjects, moreProjects } from '../data/portfolio';
import { projectExperiences } from '../data/experiences';
import Glyph from '../components/Glyph';
import ProjectExperience from '../components/ProjectExperience';
import {
  PreviewDialog,
  ProjectActions,
  ProjectImage,
  Tags,
} from '../components/Projects';

const projects = [...featuredProjects, ...moreProjects];
const sourceLabels = {
  'README.md': 'Project documentation',
  'src/compiler/pipeline/compile.ts': 'Contract compiler implementation',
  'src/components/workspace/workspace-view.tsx': 'Workspace implementation',
  'package.json': 'Project dependencies',
  'backend/ballot_service/app.py': 'Ballot service implementation',
  'auditor/verify_election.py': 'Independent audit implementation',
  'backend/requirements.txt': 'Backend dependencies',
  'frontend/package.json': 'Frontend dependencies',
  'docs/LIMITATIONS.md': 'Documented research limitations',
};

function ProjectScope({ project, onDiscussProject }) {
  return (
    <div className="project-experience project-experience-standalone">
      <div className="case-study-content">
        <div className="case-study-grid">
          <div className="case-proof">
            <section aria-labelledby={`${project.id}-role-title`}>
              <h2
                className="case-section-title"
                id={`${project.id}-role-title`}
              >
                My contribution
              </h2>
              <p>{project.contribution}</p>
            </section>
            <section aria-labelledby={`${project.id}-scope-title`}>
              <h2
                className="case-section-title"
                id={`${project.id}-scope-title`}
              >
                Scope &amp; limitations
              </h2>
              <p>{project.scope}</p>
            </section>
          </div>
          <section aria-labelledby={`${project.id}-evidence-title`}>
            <h2
              className="case-section-title"
              id={`${project.id}-evidence-title`}
            >
              Evidence you can inspect
            </h2>
            <ul className="case-evidence-list">
              {project.evidence.map((url) => {
                const path = url.split('/').slice(7).join('/');
                return (
                  <li key={url}>
                    <a href={url} target="_blank" rel="noopener noreferrer">
                      <span>{sourceLabels[path] || path}</span>
                      <span className="evidence-kind">Source</span>
                      <Glyph name="code" size={15} />
                    </a>
                  </li>
                );
              })}
            </ul>
          </section>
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
    </div>
  );
}

export default function ProjectDetail({ onDiscussProject }) {
  const { projectId } = useParams();
  const [preview, setPreview] = useState(null);
  const project = projects.find((item) => item.id === projectId?.toLowerCase());

  if (!project) {
    return (
      <section
        className="project-detail-page page-view"
        aria-labelledby="project-not-found-title"
      >
        <div className="shell project-not-found">
          <p className="section-kicker">PROJECT NOT FOUND</p>
          <h1 id="project-not-found-title" tabIndex={-1}>
            That project is not in this portfolio.
          </h1>
          <p>Browse the verified projects and their implementation details.</p>
          <Link className="button button-primary" to="/projects">
            <Glyph name="grid" size={18} /> Back to projects
          </Link>
        </div>
      </section>
    );
  }

  const experience = projectExperiences[project.id];

  return (
    <article
      className="project-detail-page page-view"
      aria-labelledby="project-detail-title"
    >
      <div className="shell">
        <nav className="project-breadcrumbs" aria-label="Breadcrumb">
          <ol>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/projects">Projects</Link>
            </li>
            <li>
              <span aria-current="page">{project.name}</span>
            </li>
          </ol>
        </nav>

        <header className="project-detail-header">
          <div className="project-category">
            <span>{project.category}</span>
            {project.team && <span className="subtle-tag">Team project</span>}
          </div>
          <h1 id="project-detail-title" tabIndex={-1}>
            {project.name}
          </h1>
          <p className="project-problem">{project.problem}</p>
          <p className="project-built">{project.built}</p>
          <Tags items={project.tags} />
          <ProjectActions
            project={project}
            onDiscussProject={onDiscussProject}
          />
        </header>

        {project.notice && (
          <p className="case-notice">
            <Glyph name="database" size={18} />
            <span>{project.notice}</span>
          </p>
        )}

        <figure className="project-detail-figure">
          <ProjectImage project={project} onPreview={setPreview} fullSize />
          <figcaption className="preview-caption">
            {project.imageLabel} · Screenshot of the actual project interface.
          </figcaption>
        </figure>

        {experience ? (
          <ProjectExperience
            key={project.id}
            project={project}
            experience={experience}
            onDiscussProject={onDiscussProject}
            standalone
          />
        ) : (
          <ProjectScope project={project} onDiscussProject={onDiscussProject} />
        )}

        <div className="project-detail-return">
          <Link className="text-link" to="/projects">
            <Glyph name="grid" size={17} /> Explore all projects
          </Link>
        </div>
      </div>
      {preview?.id === project.id && (
        <PreviewDialog project={preview} onClose={() => setPreview(null)} />
      )}
    </article>
  );
}
