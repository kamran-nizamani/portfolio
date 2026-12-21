import type { Project } from '../types';
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { featuredProjects, moreProjects } from '../data/portfolio';
import { projectExperiences } from '../data/experiences';
import { getProjectFlow } from '../data/featureFlows';
import Glyph from '../components/Glyph';
import FeatureScene from '../components/FeatureScene';
import ContinuousFlow from '../components/ContinuousFlow';
import ProjectExperience from '../components/ProjectExperience';
import {
  PreviewDialog,
  ProjectActions,
  ProjectImage,
  Tags,
} from '../components/Projects';
import '../styles/project-detail-navigation.css';

const projects = [...featuredProjects, ...moreProjects];
const sourceLabels: Record<string,string> = {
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

function ProjectScope({ project, onDiscussProject }: { project: Project; onDiscussProject: (id: string) => void }) {
  const flow = getProjectFlow(project);
  return (
    <div className="project-experience project-experience-standalone">
      <div className="case-study-content">
        {flow && (
          <ContinuousFlow
            steps={flow.steps}
            label={flow.label}
            className="project-scope-flow"
          />
        )}
        <div className="case-study-grid">
          <div className="case-proof">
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
              {project.repositoryVisibility === 'private' ? 'Repository access' : 'Evidence you can inspect'}
            </h2>
            {project.repositoryVisibility === 'private' ? (
              <p>The source is held in a private team repository. Public source links and a live demo are not available.</p>
            ) : <ul className="case-evidence-list">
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
            </ul>}
          </section>
        </div>
        {onDiscussProject && (
          <div className="case-study-footer">
            <div>
              <strong>Have a related idea?</strong>
              <p>Have a question about {project.name}?</p>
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

function ProjectSectionNavigation({ project, hasWorkflow }: {project: Project; hasWorkflow: boolean}) {
  const sections = [
    ...(hasWorkflow
      ? [
          { label: 'Workflow', id: `workflow-${project.id}-heading` },
          { label: 'Decisions', id: `${project.id}-decisions-title` },
        ]
      : []),
    { label: 'Scope', id: `${project.id}-scope-title` },
    { label: project.repositoryVisibility === 'private' ? 'Repository access' : 'Source evidence', id: `${project.id}-evidence-title` },
  ];

  return (
    <nav
      className="project-section-navigation"
      aria-label="On this project page"
    >
      <span className="project-section-navigation-label">On this page</span>
      <ul>
        {sections.map((section) => (
          <li key={section.id}>
            <Link to={{ hash: `#${section.id}` }}>{section.label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function ProjectSequenceNavigation({ project }: { project: Project }) {
  const index = projects.findIndex((item) => item.id === project.id);
  const previous = projects[index - 1];
  const next = projects[index + 1];

  return (
    <nav
      className="project-sequence-navigation"
      aria-labelledby={`${project.id}-browse-title`}
    >
      <div className="project-sequence-header">
        <h2 id={`${project.id}-browse-title`}>More projects</h2>
        <Link className="text-link" to={`/projects#project-${project.id}`}>
          <Glyph name="grid" size={17} /> Explore all projects
        </Link>
      </div>
      <div className="project-sequence-grid">
        {previous && (
          <Link
            className="project-sequence-card project-sequence-previous"
            data-depth-card="project"
            to={`/projects/${previous.id}`}
            rel="prev"
            aria-label={`Previous project: ${previous.name}`}
          >
            <span className="project-sequence-direction">
              Previous project
            </span>
            <span className="project-sequence-category">{previous.category}</span>
            <strong className="project-sequence-name">{previous.name}</strong>
          </Link>
        )}
        {next && (
          <Link
            className="project-sequence-card project-sequence-next"
            data-depth-card="project"
            to={`/projects/${next.id}`}
            rel="next"
            aria-label={`Next project: ${next.name}`}
          >
            <span className="project-sequence-direction">
              Next project
            </span>
            <span className="project-sequence-category">{next.category}</span>
            <strong className="project-sequence-name">{next.name}</strong>
          </Link>
        )}
      </div>
    </nav>
  );
}

export default function ProjectDetail({ onDiscussProject }: { onDiscussProject: (id: string) => void }) {
  const { projectId } = useParams();
  const [preview, setPreview] = useState<Project | null>(null);
  const project = projects.find((item) => item.id === projectId?.toLowerCase());

  if (!project) {
    return (
      <section
        className="project-detail-page page-view" data-page="projects"
        aria-labelledby="project-not-found-title"
      >
        <div className="shell project-not-found">
          <p className="section-kicker">PROJECT NOT FOUND</p>
          <h1 id="project-not-found-title" tabIndex={-1}>
            That project is not in this portfolio.
          </h1>
          <p>This project link may have changed.</p>
          <Link className="button button-primary" to="/projects">
            <Glyph name="grid" size={18} /> Back to projects
          </Link>
        </div>
      </section>
    );
  }

  const experience = projectExperiences[project.id as keyof typeof projectExperiences];

  return (
    <article
      className="project-detail-page page-view" data-page="projects"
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

        <header className="project-detail-header has-feature-scene">
          <div className="project-category">
            <span>{project.category}</span>
            {'team' in project && project.team && <span className="subtle-tag">Team project</span>}
          </div>
          <h1 id="project-detail-title" tabIndex={-1}>
            {project.name}
          </h1>
          <p className="project-problem">{project.problem}</p>
          <p className="project-built">{project.built}</p>
          <section
            className="project-opening-contribution"
            aria-labelledby={`${project.id}-role-title`}
          >
            <h2 className="case-section-title" id={`${project.id}-role-title`}>
              My contribution
            </h2>
            <p>{project.contribution}</p>
          </section>
          <Tags items={project.tags} />
          <ProjectActions
            project={project}
            onDiscussProject={onDiscussProject}
          />
          <FeatureScene variant="projects" className="feature-scene-detail" />
        </header>

        <ProjectSectionNavigation
          project={project}
          hasWorkflow={Boolean(experience)}
        />

        {project.notice && (
          <p className="case-notice">
            <Glyph name="database" size={18} />
            <span>{project.notice}</span>
          </p>
        )}

        <figure className="project-detail-figure" data-depth-card="preview">
          <ProjectImage project={project} onPreview={setPreview} fullSize />
          <figcaption className="preview-caption">
            {project.image ? project.imageLabel : 'Implementation overview'}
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

        <ProjectSequenceNavigation project={project} />
      </div>
      {preview?.id === project.id && (
        <PreviewDialog project={preview} onClose={() => setPreview(null)} />
      )}
    </article>
  );
}
