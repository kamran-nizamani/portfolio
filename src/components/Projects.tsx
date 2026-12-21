import type { Project } from '../types';
import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { featuredProjects, moreProjects } from '../data/portfolio';
import { getProjectFlow } from '../data/featureFlows';
import Glyph from './Glyph';
import ContinuousFlow from './ContinuousFlow';
import { skillEvidence } from '../data/experiences';
import '../styles/project-browser.css';

const allProjects = [...featuredProjects, ...moreProjects];
const projectFilters = [
  { id: 'all', label: 'All projects', projectIds: allProjects.map((project) => project.id) },
  { id: 'ai', label: 'AI & search', projectIds: ['agentiq', 'repopilot', 'intelligentquery', 'rul-lstm', 'autobugfix', 'aether'] },
  { id: 'tools', label: 'Developer tools', projectIds: ['repopilot', 'apiforge', 'autobugfix', 'aether'] },
  { id: 'research', label: 'Research', projectIds: ['amanatvote', 'rul-lstm', 'openresearch'] },
  { id: 'apps', label: 'Web apps', projectIds: ['docspace', 'autobugfix', 'openresearch', 'apiforge'] },
];

const imageSizes: Record<string, {width: number; height: number}> = {
  agentiq: { width: 1348, height: 926 },
  repopilot: { width: 1348, height: 926 },
  intelligentquery: { width: 1363, height: 936 },
  apiforge: { width: 1440, height: 900 },
  amanatvote: { width: 1363, height: 936 },
};

export function Tags({ items }: { items: string[] }) {
  return (
    <ul className="tech-tags" aria-label="Technology stack">
      {items.map((tag) => (
        <li key={tag}>{tag}</li>
      ))}
    </ul>
  );
}
export function ProjectActions({
  project,
  onDiscussProject,
  showCaseStudy = false,
}: {project: Project; onDiscussProject?: (id: string) => void; showCaseStudy?: boolean}) {
  return (
    <div className="project-actions">
      {showCaseStudy && (
        <Link
          className="button button-primary button-small"
          to={`/projects/${project.id}`}
          aria-label={`View ${project.name} case study`}
        >
          <Glyph name="book" size={17} /> Case study
        </Link>
      )}
      {project.repositoryVisibility === 'private' ? (
        <span className="repository-private"><Glyph name="code" size={16} /> Private repository</span>
      ) : <a
        className="button button-secondary button-small"
        href={project.repo ?? undefined}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={'View ' + project.name + ' on GitHub'}
      >
        <Glyph name="github" size={17} /> GitHub
      </a>}
      {project.demo && (
        <a
          className="button button-quiet button-small"
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={'Open ' + project.name + ' live demo'}
        >
          <Glyph name="external" size={16} /> Live demo
        </a>
      )}
      {onDiscussProject && (
        <button
          type="button"
          className="button button-quiet button-small"
          onClick={() => onDiscussProject(project.id)}
          aria-label={'Discuss ' + project.name}
        >
          <Glyph name="mail" size={16} /> Discuss project
        </button>
      )}
    </div>
  );
}

export function PreviewDialog({ project, onClose }: {project: Project; onClose: () => void}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);
  return (
    <dialog
      className="preview-dialog"
      data-lenis-prevent
      ref={ref}
      onClose={(event) => {
        if (!event.currentTarget.open) onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) ref.current?.close();
      }}
      aria-labelledby="preview-title"
    >
      <div className="preview-dialog-head">
        <div>
          <p className="section-kicker">{project.imageLabel}</p>
          <h2 id="preview-title">{project.name}</h2>
        </div>
        <button
          type="button"
          className="icon-button"
          onClick={() => ref.current?.close()}
          aria-label="Close project preview"
        >
          <Glyph name="close" />
        </button>
      </div>
      <img
        src={project.image ?? undefined}
        alt={
          project.imageAlt || project.name + ' actual application screenshot'
        }
        width={imageSizes[project.id]?.width}
        height={imageSizes[project.id]?.height}
      />
      <p className="preview-caption">
        {project.notice || 'Project screenshot.'}
      </p>
      <ProjectActions project={project} />
    </dialog>
  );
}
export function ProjectImage({ project, onPreview, fullSize = false }: {project: Project; onPreview: (p: Project) => void; fullSize?: boolean}) {
  if (!project.image) {
    return (
      <div className="project-source-preview" aria-label={`${project.name} implementation overview`}>
        <span className="source-preview-icon" aria-hidden="true"><Glyph name="layers" size={34} /></span>
        <p className="section-kicker">Implementation overview</p>
        <strong>{project.name}</strong>
        <ul>{project.previewItems?.map((item) => <li key={item}><Glyph name="check" size={16} /> {item}</li>)}</ul>
        
      </div>
    );
  }
  return (
    <button
      className={
        'project-preview preview-' +
        project.id +
        (fullSize ? ' project-preview-full' : '')
      }
      type="button"
      onClick={() => onPreview(project)}
      aria-label={'Enlarge ' + project.name + ' screenshot'}
      aria-haspopup="dialog"
    >
      <span className="preview-chrome">
        <span className="window-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span>{project.imageLabel}</span>
        <Glyph name="plus" size={16} />
      </span>
      <span className="project-image-wrap">
        <img
          src={project.image ?? undefined}
          alt={project.imageAlt || project.name + ' application interface'}
          loading={fullSize ? 'eager' : 'lazy'}
          decoding="async"
          width={imageSizes[project.id]?.width}
          height={imageSizes[project.id]?.height}
        />
      </span>
      <span className="preview-hint">
        Enlarge screenshot <Glyph name="plus" size={14} />
      </span>
    </button>
  );
}
function ProjectNotes({ project, includeDetails = false }: {project: Project; includeDetails?: boolean}) {
  return (
    <details className="project-notes">
      <summary>
        {includeDetails ? 'Implementation & workflow' : 'Workflow'}
        <span className="sr-only"> for {project.name}</span>
        <Glyph name="chevron" size={16} />
      </summary>
      {includeDetails && <p>{project.built}</p>}
      {includeDetails && project.previewItems && project.previewItems.length > 0 && (
        <ul>{project.previewItems.map((item) => <li key={item}>{item}</li>)}</ul>
      )}
      <ContinuousFlow {...getProjectFlow(project)} compact className="project-card-flow" />
    </details>
  );
}

function FeaturedCard({ project, onPreview, onDiscussProject, matchedSkill }: {project: Project; onPreview: (p: Project) => void; onDiscussProject: (id: string) => void; matchedSkill: string | null}) {
  return (
    <article
      id={'project-' + project.id}
      data-depth-card="project"
      className={
        'featured-card project-' +
        project.id +
        (matchedSkill ? ' has-skill-evidence' : '')
      }
      aria-labelledby={project.id + '-title'}
    >
      <div className="featured-visual">
        <ProjectImage project={project} onPreview={onPreview} />
        <p className="visual-caption">
          <span className="small-line" aria-hidden="true" />
          {project.tagline}
        </p>
        <ProjectNotes project={project} />
      </div>
      <div className="featured-copy">
        {matchedSkill && (
          <p className="project-skill-match">
            <Glyph name="check" size={15} /> {matchedSkill} evidence
          </p>
        )}
        <div className="project-category">
          <span>{project.category}</span>
          {project.team && <span className="subtle-tag">Team project</span>}
        </div>
        <h3 id={project.id + '-title'} tabIndex={-1}>
          <Link to={`/projects/${project.id}`}>{project.name}</Link>
        </h3>
        <p className="project-problem">{project.problem}</p>
        <p className="project-built">{project.built}</p>
        <div className="contribution-note">
          <span>MY CONTRIBUTION</span>
          <p>{project.contribution}</p>
        </div>
        <Tags items={project.tags} />
        <ProjectActions
          project={project}
          onDiscussProject={onDiscussProject}
          showCaseStudy
        />
      </div>
    </article>
  );
}
export default function Projects({
  selectedSkill,
  onClearSkill,
  onDiscussProject,
}: {selectedSkill: string | null; onClearSkill: () => void; onDiscussProject: (id: string) => void}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [preview, setPreview] = useState<Project | null>(null);
  const activeFilterRef = useRef<HTMLButtonElement>(null);
  const filter = projectFilters.find((item) => item.id === searchParams.get('focus')) || projectFilters[0];
  const visibleFeatured = featuredProjects.filter((project) => filter.projectIds.includes(project.id));
  const visibleMore = moreProjects.filter((project) => filter.projectIds.includes(project.id));
  const matchingIds = new Set(
    (selectedSkill ? skillEvidence[selectedSkill as keyof typeof skillEvidence]?.entries.map((entry) => entry.projectId) : null) ??
      [],
  );
  const matchingVisibleCount = filter.projectIds.filter((id) => matchingIds.has(id)).length;

  function selectFilter(id: string) {
    const next = new URLSearchParams(searchParams);
    if (id === 'all') next.delete('focus');
    else next.set('focus', id);
    if (next.toString() === searchParams.toString()) return;
    setPreview(null);
    setSearchParams(next, { state: { preserveProjectFilterScroll: true } });
  }

  if (preview && !filter.projectIds.includes(preview.id)) setPreview(null);

  return (
    <>
      <div className="shell project-browser">
        <h2 className="sr-only" id="project-browser-title">
          Browse projects by focus
        </h2>
        <div className="project-filter-options" role="group" aria-labelledby="project-browser-title">
          {projectFilters.map((item) => (
            <button
              type="button"
              key={item.id}
              ref={filter.id === item.id ? activeFilterRef : null}
              aria-pressed={filter.id === item.id}
              onClick={() => selectFilter(item.id)}
            >
              {item.label}
              <span className="project-filter-count" aria-label={`${item.projectIds.length} ${item.projectIds.length === 1 ? 'project' : 'projects'}`}>
                {item.projectIds.length}
              </span>
            </button>
          ))}
        </div>
        <p className="project-filter-result" role="status" aria-live="polite" aria-atomic="true">
          {filter.projectIds.length} of {allProjects.length} projects
        </p>
        {selectedSkill && (
          <div className="project-evidence-banner">
            <p>
              <Glyph name="code" size={18} />
              <span>
                <strong>{selectedSkill}</strong> evidence is marked on{' '}
                {matchingVisibleCount} {matchingVisibleCount === 1 ? 'project' : 'projects'} in this view.
              </span>
            </p>
            {onClearSkill && (
              <button
                type="button"
                className="text-button"
                onClick={() => {
                  activeFilterRef.current?.focus({ preventScroll: true });
                  onClearSkill();
                }}
              >
                Clear technology selection
              </button>
            )}
          </div>
        )}
      </div>
      {visibleFeatured.length > 0 && (
        <section
          className="section projects-section"
          id="projects"
          aria-labelledby="projects-title"
        >
          <div className="shell">
            <div className="collection-section-heading">
              <h2 id="projects-title">Featured <em>projects.</em></h2>
            </div>
            <div className="featured-list">
              {visibleFeatured.map((project) => (
                <FeaturedCard
                  key={project.id}
                  project={project}
                  onPreview={setPreview}
                  onDiscussProject={onDiscussProject}
                  matchedSkill={
                    matchingIds.has(project.id) ? selectedSkill : null
                  }
                />
              ))}
            </div>
          </div>
        </section>
      )}
      {visibleMore.length > 0 && (
        <section
          className="section more-section"
          id="more-projects"
          aria-labelledby="more-title"
        >
          <div className="shell">
            <div className="collection-section-heading">
              <h2 id="more-title">More <em>projects.</em></h2>
              <a
                className="text-link"
                href="https://github.com/kamran-nizamani"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Glyph name="github" size={17} /> All repositories
              </a>
            </div>
            <div className="more-grid">
              {visibleMore.map((project) => (
                <article
                  id={'project-' + project.id}
                  data-depth-card="project"
                  className={
                    'more-card project-' + project.id +
                    (matchingIds.has(project.id) ? ' has-skill-evidence' : '')
                  }
                  key={project.id}
                  aria-labelledby={project.id + '-title'}
                >
                  {project.image && (
                    <div className="project-visual-flow">
                      <ProjectImage project={project} onPreview={setPreview} />
                    </div>
                  )}
                  <div className="more-copy">
                    {matchingIds.has(project.id) && (
                      <p className="project-skill-match">
                        <Glyph name="check" size={15} /> {selectedSkill} evidence
                      </p>
                    )}
                    <p className="project-category">{project.category}</p>
                    <h3 id={project.id + '-title'} tabIndex={-1}>
                      <Link to={`/projects/${project.id}`}>{project.name}</Link>
                    </h3>
                    <p className="project-problem">{project.problem}</p>
                    <div className="contribution-note">
                      <span>MY CONTRIBUTION</span>
                      <p>{project.contribution}</p>
                    </div>
                    <Tags items={project.tags} />
                    <ProjectNotes project={project} includeDetails />
                    <ProjectActions
                      project={project}
                      onDiscussProject={onDiscussProject}
                      showCaseStudy
                    />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
      {preview && (
        <PreviewDialog project={preview} onClose={() => setPreview(null)} />
      )}
    </>
  );
}
