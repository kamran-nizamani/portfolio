import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import HomeNetwork from '../components/HomeNetwork';
import Skills from '../components/Skills';
import Glyph from '../components/Glyph';
import HomeContributions from '../components/HomeContributions';
import FeatureScene from '../components/FeatureScene';
import ContinuousFlow from '../components/ContinuousFlow';
import { featuredProjects, moreProjects } from '../data/portfolio';
import { getProjectFlow } from '../data/featureFlows';
import '../styles/home-premium.css';

// Recorded dimensions of the genuine project captures used on this page.
const previewDimensions = {
  agentiq: { width: 1348, height: 926 },
  repopilot: { width: 1348, height: 926 },
  intelligentquery: { width: 1363, height: 936 },
};

const researchProject = moreProjects.find((project) => project.id === 'amanatvote');

const destinations = [
  {
    path: '/skills',
    depth: 'skill',
    icon: 'code',
    title: 'Skills with context',
    description:
      'Explore the technologies through real project implementations.',
  },
  {
    path: '/open-source',
    depth: 'contribution',
    icon: 'merge',
    title: 'Open-source contributions',
    description:
      'Read selected fixes and improvements in established codebases.',
  },
  {
    path: '/about',
    depth: 'about',
    icon: 'book',
    title: 'A little about me',
    description:
      'My Computer Science background, interests, and approach to building.',
  },
  {
    path: '/learning',
    depth: 'course',
    icon: 'layers',
    title: 'Learning record',
    description: 'Coursework across AI, data analysis, and cybersecurity.',
  },
];

export default function Home({ selectedSkill, onSelectSkill }) {
  return (
    <div className="home-page">
      <Hero />
      <div className="shell stack-band">
        <span>From idea to implementation</span>
        <ul aria-label="Selected technologies">
          {['Python', 'TypeScript', 'React', 'Node.js'].map(item => <li key={item}>{item}</li>)}
        </ul>
        <Link to="/#home-work-title">Explore the full portfolio <Glyph name="down" size={16} /></Link>
      </div>
      <HomeNetwork />
      <section className="section home-work" aria-labelledby="home-work-title">
        <div className="shell">
          <div className="section-heading compact has-feature-scene">
            <div>
              <p className="section-kicker">Featured projects</p>
              <h2 id="home-work-title">A closer look at the work.</h2>
              <p className="work-intro">Explore the decisions and code behind my projects.</p>
            </div>
            <Link className="text-link" to="/projects">
              All projects <Glyph name="arrowUpRight" size={17} />
            </Link>
            <FeatureScene variant="projects" className="feature-scene-section" />
          </div>
          <div className="home-project-grid">
            {featuredProjects.map((project) => (
              <article className="home-project-card" data-depth-card="project" key={project.id}>
                <div className="home-project-visual">
                  <Link
                    className="home-project-image"
                    to={`/projects/${project.id}`}
                    aria-label={`Explore ${project.name}`}
                  >
                    <img
                      src={project.image}
                      alt={`${project.name} application interface`}
                      loading="lazy"
                      width={previewDimensions[project.id].width}
                      height={previewDimensions[project.id].height}
                      decoding="async"
                    />
                  </Link>
                </div>
                <div className="home-project-copy">
                  <p className="project-category">{project.category}</p>
                  <h3>
                    <Link to={`/projects/${project.id}`}>{project.name}</Link>
                  </h3>
                  <p>{project.problem}</p>
                  <ul className="home-project-tags" aria-label="Technology stack">
                    {project.tags.slice(0, 3).map((technology) => (
                      <li key={technology}>{technology}</li>
                    ))}
                  </ul>
                  {project.id === 'intelligentquery' && (
                    <p className="project-limit">Search backend unavailable</p>
                  )}
                  <div className="project-cta">
                    <Link className="text-link" to={`/projects/${project.id}`}
                      aria-label={`Read ${project.name} case study`}>
                      Explore project <Glyph name="arrowUpRight" size={16} />
                    </Link>
                    <details className="project-steps">
                      <summary aria-label={`Workflow for ${project.name}`}>
                        Workflow <Glyph name="chevron" size={14} />
                      </summary>
                      <ContinuousFlow {...getProjectFlow(project)} compact className="home-project-flow" />
                    </details>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <HomeContributions />
      {researchProject && (
        <section
          className="section home-research"
          aria-labelledby="home-research-title"
        >
          <div className="shell">
            <div className="home-research-card" data-depth-card="research">
              <div className="home-research-copy has-feature-scene">
                <p className="section-kicker">Academic research prototype</p>
                <h2 id="home-research-title">{researchProject.name}</h2>
                <FeatureScene variant="research" className="feature-scene-research" />
                <p className="home-research-problem">{researchProject.problem}</p>
                <p className="home-research-scope">{researchProject.scope}</p>
                <Link className="button button-secondary" to="/research">
                  Explore research
                </Link>
              </div>
              <Link
                className="home-research-image"
                to="/research"
                aria-label={`Explore ${researchProject.name} research`}
              >
                <img
                  src={researchProject.image}
                  alt={`${researchProject.name} actual public interface`}
                  width="1363"
                  height="936"
                  loading="lazy"
                  decoding="async"
                />
                <span>{researchProject.imageLabel}</span>
              </Link>
            </div>
          </div>
        </section>
      )}
      <Skills selectedSkill={selectedSkill} onSelectSkill={onSelectSkill} />
      <section className="shell horizon-bio" aria-labelledby="horizon-about">
        <img src="/profile.png" loading="lazy" width="100" height="100" alt="Kamran Khan" />
        <div><p className="section-kicker">ABOUT ME</p><h2 id="horizon-about">A little about me.</h2>
        <p>I’m a Computer Science student at Sukkur IBA University (expected graduation 2027). I build full-stack web applications and work on applied AI, with a growing focus on cybersecurity.</p>
        <Link className="text-link" to="/about">More about me <Glyph name="arrowUpRight" size={17} /></Link></div>
      </section>
      <section
        className="section home-explore"
        aria-labelledby="home-explore-title"
      >
        <div className="shell">
          <div className="section-heading compact">
            <div>
              <p className="section-kicker">BEYOND THE PROJECTS</p>
              <h2 id="home-explore-title">Get to know how I work.</h2>
            </div>
          </div>
          <div className="home-destinations">
            {destinations.map((item) => (
              <Link className="home-destination" data-depth-card={item.depth} to={item.path} key={item.path}>
                <Glyph name={item.icon} size={24} />
                <div>
                  <h3>{item.title} <Glyph name="arrowUpRight" size={16} /></h3>
                  <p>{item.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section
        className="home-contact shell"
        data-depth-card="contact"
        aria-labelledby="home-contact-title"
      >
        <div>
          <p className="section-kicker">LET’S CONNECT</p>
          <h2 id="home-contact-title">Have something useful in mind?</h2>
          <p>
            I’m open to internships, projects, and technical collaborations.
          </p>
        </div>
        <div className="contact-actions">
          <Link className="button button-primary" to="/contact">
            Start a conversation <Glyph name="mail" size={18} />
          </Link>
          <div>
            <Link to="/apply">Apply for a Job <Glyph name="arrowUpRight" size={15} /></Link>
            <Link to="/apply#contact">Hire Me <Glyph name="arrowUpRight" size={15} /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
