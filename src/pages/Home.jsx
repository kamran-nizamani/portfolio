import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import Glyph from '../components/Glyph';
import { featuredProjects } from '../data/portfolio';

const destinations = [
  {
    path: '/skills',
    icon: 'code',
    title: 'Skills with context',
    description:
      'Explore the technologies through real project implementations.',
  },
  {
    path: '/open-source',
    icon: 'merge',
    title: 'Open-source contributions',
    description:
      'Read selected fixes and improvements in established codebases.',
  },
  {
    path: '/about',
    icon: 'book',
    title: 'A little about me',
    description:
      'My Computer Science background, interests, and approach to building.',
  },
  {
    path: '/learning',
    icon: 'layers',
    title: 'Learning record',
    description: 'Coursework across AI, data analysis, and cybersecurity.',
  },
];

export default function Home() {
  return (
    <div className="home-page">
      <Hero />
      <section className="section home-work" aria-labelledby="home-work-title">
        <div className="shell">
          <div className="section-heading compact">
            <div>
              <p className="section-kicker">A FEW THINGS I’VE BUILT</p>
              <h2 id="home-work-title">A closer look at the work.</h2>
            </div>
            <Link className="text-link" to="/projects">
              All projects <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="home-project-grid">
            {featuredProjects.map((project) => (
              <article className="home-project-card" key={project.id}>
                <Link
                  className="home-project-image"
                  to={`/projects/${project.id}`}
                  aria-label={`Explore ${project.name}`}
                >
                  <img
                    src={project.image}
                    alt={`${project.name} application interface`}
                    loading="lazy"
                    width="1363"
                    height="936"
                    decoding="async"
                  />
                </Link>
                <div className="home-project-copy">
                  <p className="project-category">{project.category}</p>
                  <h3>
                    <Link to={`/projects/${project.id}`}>{project.name}</Link>
                  </h3>
                  <p>{project.problem}</p>
                  <Link
                    className="text-link"
                    to={`/projects/${project.id}`}
                    aria-label={`Read ${project.name} case study`}
                  >
                    Explore project <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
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
              <Link className="home-destination" to={item.path} key={item.path}>
                <Glyph name={item.icon} size={24} />
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
                <span className="destination-arrow" aria-hidden="true">
                  ↗
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section
        className="home-contact shell"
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
