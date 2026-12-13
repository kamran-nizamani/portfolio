import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import HomeNetwork from '../components/HomeNetwork';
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

export default function Home() {
  return (
    <div className="home-page">
      <Hero />
      <HomeNetwork />
      <section className="section home-work" aria-labelledby="home-work-title">
        <div className="shell">
          <div className="section-heading compact has-feature-scene">
            <div>
              <p className="section-kicker">A FEW THINGS I’VE BUILT</p>
              <h2 id="home-work-title">A closer look at the work.</h2>
            </div>
            <Link className="text-link" to="/projects">
              All projects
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
                  <ContinuousFlow
                    {...getProjectFlow(project)}
                    compact
                    className="home-project-flow"
                  />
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
                  <Link
                    className="text-link"
                    to={`/projects/${project.id}`}
                    aria-label={`Read ${project.name} case study`}
                  >
                    Explore project
                  </Link>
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
                  <h3>{item.title}</h3>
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
        <Link className="button button-primary" to="/contact">
          Start a conversation <Glyph name="mail" size={18} />
        </Link>
      </section>
    </div>
  );
}
