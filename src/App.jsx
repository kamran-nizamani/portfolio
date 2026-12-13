import { useEffect, useMemo, useState } from 'react';
import {
  BrowserRouter,
  Link,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import { useMotionPreference } from './hooks/useMotionPreference';
import { ContactDraftProvider } from './context/ContactDraftContext';
import RouteEffects from './components/RouteEffects';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import PageFrame from './pages/PageFrame';
import ProjectDetail from './pages/ProjectDetail';
import Projects from './components/Projects';
import OpenSource from './components/OpenSource';
import About from './components/About';
import Skills from './components/Skills';
import Certifications from './components/Certifications';
import Contact from './components/Contact';

function ContactPage() {
  const location = useLocation();
  // Anchor-only navigation must not replay a project draft. A fresh visit from
  // another page remounts this route and captures its new history key.
  const request = useMemo(() => {
    const projectId = new URLSearchParams(location.search).get('project');
    return projectId ? { projectId, requestId: location.key } : undefined;
  }, [location.pathname, location.search]);
  return (
    <PageFrame
      name="Contact"
      title="Start a conversation."
      description="An internship, a freelance project, or something we can build together."
    >
      <Contact projectRequest={request} />
    </PageFrame>
  );
}

function NotFound() {
  return (
    <PageFrame
      name="Page not found"
      title="This page isn’t here."
      description="The link may have changed. You can continue with the project collection or return home."
    >
      <div className="shell not-found-actions">
        <Link className="button button-primary" to="/projects">
          Explore projects
        </Link>
        <Link className="button button-secondary" to="/">
          Back to home
        </Link>
      </div>
    </PageFrame>
  );
}

function PortfolioRoutes() {
  const reducedMotion = useMotionPreference();
  const location = useLocation();
  const navigate = useNavigate();
  const [selectedSkill, setSelectedSkill] = useState(null);

  function discussProject(projectId) {
    navigate(`/contact?project=${encodeURIComponent(projectId)}`);
  }

  useEffect(() => {
    if (reducedMotion || window.matchMedia('(pointer: coarse)').matches) return;
    const lenis = new Lenis({
      duration: 0.7,
      smoothWheel: true,
      anchors: true,
      autoRaf: false,
    });
    let frame = 0;
    const raf = (time) => {
      lenis.raf(time);
      frame = window.requestAnimationFrame(raf);
    };
    frame = window.requestAnimationFrame(raf);
    return () => {
      window.cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, [reducedMotion, location.pathname]);

  return (
    <MotionConfig reducedMotion="user">
      <div id="page-top" />
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <RouteEffects />
      <Navbar />
      <ScrollProgress key={location.pathname} />
      <main id="main-content" tabIndex={-1}>
        <div className="route-screen" key={location.pathname}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route
              path="/projects"
              element={
                <PageFrame
                  name="Projects"
                  title="Work you can explore."
                  description="The problems, implementations, and decisions behind my selected software projects."
                >
                  <Projects
                    selectedSkill={selectedSkill}
                    onClearSkill={() => setSelectedSkill(null)}
                    onDiscussProject={discussProject}
                  />
                </PageFrame>
              }
            />
            <Route
              path="/projects/:projectId"
              element={<ProjectDetail onDiscussProject={discussProject} />}
            />
            <Route
              path="/open-source"
              element={
                <PageFrame
                  name="Open source"
                  title="Contributing in the open."
                  description="Selected pull requests, their engineering context, and their checked review status."
                >
                  <OpenSource />
                </PageFrame>
              }
            />
            <Route
              path="/about"
              element={
                <PageFrame
                  name="About"
                  title="The person behind the work."
                  description="My background, interests, and the kind of engineering I’m learning to do well."
                >
                  <About />
                  <div className="shell page-related-links">
                    <Link to="/skills">
                      Explore my skills <span aria-hidden="true">↗</span>
                    </Link>
                    <Link to="/learning">
                      View my learning record <span aria-hidden="true">↗</span>
                    </Link>
                  </div>
                </PageFrame>
              }
            />
            <Route
              path="/skills"
              element={
                <PageFrame
                  name="Skills"
                  title="A toolkit grounded in projects."
                  description="Choose a technology to see where it is used, inspect the source, and understand my contribution."
                >
                  <Skills
                    selectedSkill={selectedSkill}
                    onSelectSkill={setSelectedSkill}
                  />
                </PageFrame>
              }
            />
            <Route
              path="/learning"
              element={
                <PageFrame
                  name="Learning"
                  title="Always something to learn."
                  description="A focused record of coursework alongside my Computer Science studies."
                >
                  <Certifications />
                  <div className="shell page-related-links">
                    <Link to="/about">
                      More about my background <span aria-hidden="true">↗</span>
                    </Link>
                    <Link to="/skills">
                      See the toolkit in practice{' '}
                      <span aria-hidden="true">↗</span>
                    </Link>
                  </div>
                </PageFrame>
              }
            />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </main>
      <Footer />
      <ScrollToTop />
    </MotionConfig>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ContactDraftProvider>
        <PortfolioRoutes />
      </ContactDraftProvider>
    </BrowserRouter>
  );
}
