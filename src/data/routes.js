import { featuredProjects, moreProjects } from './portfolio.js';

export const siteUrl = 'https://kamrandev.me';

// This manifest serves both client-side metadata and static entry-page generation.
// Paths are React Router paths; directory-hosted canonical URLs end with a slash.
export const routeDefinitions = [
  {
    path: '/',
    title: 'Kamran Khan — Full-Stack Developer & AI Tools',
    description:
      'Kamran Khan, a Computer Science student and Full-Stack Developer building useful AI-powered products and developer tools.',
  },
  {
    path: '/projects',
    title: 'Projects — Kamran Khan',
    description:
      'Explore Kamran Khan’s software projects, source repositories, implementation details, and contributions.',
  },
  ...[...featuredProjects, ...moreProjects].map((project) => ({
    path: `/projects/${project.id}`,
    title: `${project.name} — Kamran Khan`,
    description: `Explore ${project.name} in Kamran Khan’s portfolio, including the project overview, implementation, technology stack, and contribution details.`,
  })),
  {
    path: '/open-source',
    title: 'Open Source — Kamran Khan',
    description:
      'Open-source contributions by Kamran Khan, with merged pull requests and open work listed separately.',
  },
  {
    path: '/about',
    title: 'About — Kamran Khan',
    description:
      'About Kamran Khan, a Computer Science student at Sukkur IBA University interested in full-stack development, AI, and data science.',
  },
  {
    path: '/skills',
    title: 'Skills — Kamran Khan',
    description:
      'Explore the technologies Kamran Khan works with, connected to real projects and implementation evidence.',
  },
  {
    path: '/learning',
    title: 'Learning — Kamran Khan',
    description:
      'Explore the AI, data analysis, and cybersecurity coursework recorded in Kamran Khan’s portfolio.',
  },
  {
    path: '/contact',
    title: 'Contact — Kamran Khan',
    description:
      'Contact Kamran Khan about internships, freelance projects, technical collaboration, or open-source work. Prepare a personal email draft.',
  },
].map((route) => ({
  ...route,
  canonical: `${siteUrl}${route.path === '/' ? '/' : `${route.path}/`}`,
  robots: 'index, follow',
}));

export const notFoundMeta = {
  path: '/404.html',
  title: 'Page not found — Kamran Khan',
  description:
    'The requested page is not part of Kamran Khan’s portfolio. Browse projects, skills, or contact information.',
  canonical: `${siteUrl}/404.html`,
  robots: 'noindex, follow',
};

export function resolvePageMeta(pathname = '/') {
  if (typeof pathname !== 'string') return notFoundMeta;
  const path =
    pathname.split(/[?#]/, 1)[0].replace(/\/+$/, '').toLowerCase() || '/';
  return routeDefinitions.find((route) => route.path === path) ?? notFoundMeta;
}
