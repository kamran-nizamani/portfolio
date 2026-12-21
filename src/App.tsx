import { useLayoutEffect, useMemo, useState } from 'react';
import {
  BrowserRouter,
  Link,
  Route,
  Routes,
  useLocation,
  useMatch,
  useNavigate,
} from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import { useMotionPreference } from './hooks/useMotionPreference';
import { useSessionIntro } from './hooks/useSessionIntro';
import { useFeatureDepth } from './hooks/useFeatureDepth';
import { ContactDraftProvider } from './context/ContactDraftContext';
import RouteEffects from './components/RouteEffects';
import Navbar from './components/Navbar';
import { useAppInstall } from './hooks/useAppInstall';
import AmbientGlass from './components/AmbientGlass';
import { worldFor } from './data/worlds.js';
import SiteMotion from './components/SiteMotion';
import IntroScreen from './components/IntroScreen';
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import Research from './pages/Research';
import Resume from './pages/Resume';
import Apply from './pages/Apply';
import Experience from './pages/Experience';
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
    // eslint-disable-next-line react-hooks/exhaustive-deps -- Hash-only history entries must not replay an existing project draft.
  }, [location.pathname, location.search]);
  return (
    <PageFrame
      name="Contact"
      title={<>Get in <em>touch.</em></>}
      description="I’m based in Sukkur, Pakistan. I’m open to internships, remote work and open-source collaborations."
    >
      <Contact projectRequest={request} />
    </PageFrame>
  );
}

function NotFound() {
  return (
    <PageFrame
      name="Page not found"
      title="Page not found."
      description="The address may have changed. My projects and homepage are still here."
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
  const isAbout = Boolean(useMatch('/about'));
  const location = useLocation();
  const navigate = useNavigate();
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [motionControlTarget, setMotionControlTarget] = useState<HTMLDivElement | null>(null);
  const intro = useSessionIntro(location, reducedMotion);
  const install = useAppInstall();
  useFeatureDepth(location.pathname);

  function discussProject(projectId: string) {
    navigate(`/contact?project=${encodeURIComponent(projectId)}`);
  }

  useLayoutEffect(() => {
    // The hero tracks the browser's native scroll. Don't add wheel easing on top.
    if (reducedMotion || window.matchMedia('(pointer: coarse)').matches || location.pathname === '/') return;
    const lenis = new Lenis({
      duration: 0.7,
      smoothWheel: true,
      // RouteEffects owns anchor scrolling and focus; avoid a second scroll.
      anchors: false,
      autoRaf: false,
    });
    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = window.requestAnimationFrame(raf);
    };
    frame = window.requestAnimationFrame(raf);
    return () => {
      window.cancelAnimationFrame(frame);
      lenis.destroy();
    };
    // Tear down inertia before RouteEffects positions a new route or anchor.
  }, [reducedMotion, location.key, location.pathname]);

  return (
    <MotionConfig reducedMotion="user">
      <div id="page-top" />
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <RouteEffects />
      <Navbar motionControlRef={setMotionControlTarget} />
      {install.offer}
      <AmbientGlass
        home={location.pathname === '/'}
        showPortrait={isAbout}
        world={worldFor(location.pathname)}
        controlTarget={motionControlTarget}
      />
      <ScrollProgress key={location.pathname} />
      <main id="main-content" tabIndex={-1}>
        <div className="route-screen" key={location.pathname}>
          <SiteMotion />
          <Routes>
            <Route path="/" element={<Home selectedSkill={selectedSkill} onSelectSkill={setSelectedSkill} />} />
            <Route path="/research" element={<Research />} />
            <Route path="/resume" element={<Resume />} />
            <Route path="/apply" element={<Apply />} />
            <Route path="/experience" element={<Experience selectedSkill={selectedSkill} onSelectSkill={setSelectedSkill} />} />
            <Route
              path="/projects"
              element={
                <PageFrame
                  name="Projects"
                  className="project-collection-page"
                  title={<>Software I’ve <em>built.</em></>}
                  description="My projects cover AI agent evaluation, codebase navigation and document search."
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
                  title={<>Working <em>upstream.</em></>}
                  description="I’ve contributed fixes to Docling’s PDF parser and to the way Hugging Face Transformers handles images."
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
                  title={<>I’m <em>Kamran.</em></>}
                  description="I study Computer Science at Sukkur IBA University. I’m interested in how search engines rank documents and how models pick up emotion in text."
                >
                  <About />
                </PageFrame>
              }
            />
            <Route
              path="/skills"
              element={
                <PageFrame
                  name="Skills"
                  title={<>Tools in <em>practice.</em></>}
                  description="Pick a technology to see what I built with it and open the source file."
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
                  title={<>My <em>coursework.</em></>}
                  description="Alongside my degree, I’ve studied how to work with data, apply AI and assess security risks."
                >
                  <Certifications />
                  <div className="shell page-related-links">
                    <Link to="/about">
                      About me
                    </Link>
                    <Link to="/skills">
                      Technical skills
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
      <Footer onInstall={install.request} />
      {install.guide}
      <ScrollToTop />
      {intro.show && <IntroScreen onDismiss={intro.dismiss} />}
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
