import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation, useNavigate, useNavigationType } from 'react-router-dom';
import { resolvePageMeta } from '../data/routes';

const legacyPages: Record<string,string> = {
  '#projects': '/projects',
  '#more-projects': '/projects#more-projects',
  '#open-source': '/open-source',
  '#about': '/about',
  '#skills': '/skills',
  '#certifications': '/learning',
  '#contact': '/contact',
};

function updateMeta(selector: string, content: string) {
  const node = document.head.querySelector(selector);
  if (node) node.setAttribute('content', content);
}

export default function RouteEffects() {
  const location = useLocation();
  const navigate = useNavigate();
  const navigationType = useNavigationType();
  const currentKey = useRef(location.key);
  const positions = useRef(new Map<string, number>());
  const firstRender = useRef(true);
  const previousLocation = useRef<{pathname: string} | null>(null);

  useEffect(() => {
    const previous = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';
    const remember = () =>
      positions.current.set(currentKey.current, window.scrollY);
    window.addEventListener('scroll', remember, { passive: true });
    return () => {
      window.removeEventListener('scroll', remember);
      window.history.scrollRestoration = previous;
    };
  }, []);

  useEffect(() => {
    if (location.pathname === '/' && legacyPages[location.hash]) {
      navigate(legacyPages[location.hash], { replace: true });
    }
  }, [location.pathname, location.hash, navigate]);

  useLayoutEffect(() => {
    if (location.pathname === '/' && legacyPages[location.hash]) return;
    const metadata = resolvePageMeta(location.pathname);
    document.title = metadata.title;
    updateMeta('meta[name="description"]', metadata.description);
    updateMeta('meta[property="og:title"]', metadata.title);
    updateMeta('meta[property="og:description"]', metadata.description);
    updateMeta('meta[name="twitter:title"]', metadata.title);
    updateMeta('meta[name="twitter:description"]', metadata.description);
    const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (metadata.canonical) {
      canonical?.setAttribute('href', metadata.canonical);
      updateMeta('meta[property="og:url"]', metadata.canonical);
    }
    let robots = document.head.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (!robots) {
      robots = document.createElement('meta');
      robots.name = 'robots';
      document.head.appendChild(robots);
    }
    robots.content = metadata.robots;
    currentKey.current = location.key;

    const initial = firstRender.current;
    firstRender.current = false;
    const previous = previousLocation.current;
    previousLocation.current = { pathname: location.pathname };
    if (
      !initial &&
      previous?.pathname === location.pathname &&
      location.state?.preserveProjectFilterScroll &&
      navigationType !== 'POP'
    ) {
      positions.current.set(location.key, window.scrollY);
      return;
    }
    const anchorId = location.hash.slice(1);
    const target = anchorId ? document.getElementById(anchorId) : null;
    if (navigationType === 'POP' && positions.current.has(location.key)) {
      window.scrollTo({
        top: positions.current.get(location.key),
        behavior: 'instant',
      });
    } else if (target) {
      target.scrollIntoView({ behavior: 'instant', block: 'start' });
    } else if (!initial) {
      window.scrollTo({
        top: 0,
        behavior: 'instant',
      });
    }
    if (initial && !target) return;
    const headingSelector = 'h1, h2, h3, h4, h5, h6';
    const destination = target && anchorId !== 'page-top'
      ? target.matches(`${headingSelector}, main`)
        ? target
        : target.querySelector(headingSelector) || target
      : document.querySelector('main h1');
    if (destination instanceof HTMLElement) {
      destination.setAttribute('tabindex', '-1');
      destination.focus({ preventScroll: true });
    }
  }, [
    location.key,
    location.pathname,
    location.hash,
    location.search,
    location.state,
    navigationType,
  ]);

  return null;
}
