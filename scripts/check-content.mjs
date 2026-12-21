import { readFile, readdir, stat } from 'node:fs/promises';
import { resolve } from 'node:path';
import assert from 'node:assert/strict';
import {
  featuredProjects,
  moreProjects,
  contributions,
  certificates,
} from '../src/data/portfolio.js';
import {
  projectExperiences,
  skillGroups,
  skillEvidence,
} from '../src/data/experiences.js';

const root = resolve(import.meta.dirname, '..');
const projects = [...featuredProjects, ...moreProjects];
const projectsById = new Map(projects.map((project) => [project.id, project]));

// These additional pinned files were source-checked for the workflow copy.
// Keep new destinations explicit; this offline check never fetches the network.
const additionalVerifiedSources = {
  agentiq: [
    'https://github.com/kamran-nizamani/AgentIQ/blob/36893e9b73eb0784e25fb98835c9f6d3a5c48cb8/apps/web/package.json',
  ],
  repopilot: [
    'https://github.com/kamran-nizamani/RepoPilot/blob/2106f226457442d63e37c6342e34dfe1f8ab3b2b/package.json',
  ],
  intelligentquery: [
    'https://github.com/kamran-nizamani/-intelligent-query-analyzer-and-search-system-/blob/dce58b8cdf7f64ee1aacfdf49dad8e79d6005687/frontend/src/lib/embeddings/web-embedder.ts',
    'https://github.com/kamran-nizamani/-intelligent-query-analyzer-and-search-system-/blob/dce58b8cdf7f64ee1aacfdf49dad8e79d6005687/semantic_search/cli.py',
    'https://github.com/kamran-nizamani/-intelligent-query-analyzer-and-search-system-/blob/dce58b8cdf7f64ee1aacfdf49dad8e79d6005687/supabase/migrations/20261123_supabase_native_runtime.sql',
  ],
};

function requireText(value, context) {
  assert(
    typeof value === 'string' && value.trim().length > 0,
    `${context} must contain text`,
  );
}

function canonicalHttpsUrl(value, context) {
  requireText(value, context);
  const url = new URL(value);
  assert.equal(url.protocol, 'https:', `${context} must use HTTPS`);
  assert(
    !url.username && !url.password,
    `${context} must not embed credentials`,
  );
  url.hash = '';
  url.pathname = url.pathname.replace(/\/$/, '') || '/';
  return url.href;
}

function requireProjectUrl(value, project, context) {
  const actual = canonicalHttpsUrl(value, context);
  const url = new URL(actual);
  const repository = new URL(project.repo);
  const relativePath = url.pathname.slice(repository.pathname.length);
  const matchesRepository =
    url.origin === repository.origin &&
    url.pathname.startsWith(repository.pathname) &&
    (relativePath === '' ||
      /^\/(?:blob\/[a-f0-9]{40}\/.+|commit\/[a-f0-9]{40})$/i.test(
        relativePath,
      ));
  const matchesDemo =
    project.demo && actual === canonicalHttpsUrl(project.demo, context);
  assert(
    matchesRepository || matchesDemo,
    `${context} must match ${project.id}'s repository or verified live URL`,
  );
  const verified = [
    project.repo,
    ...project.evidence,
    ...(additionalVerifiedSources[project.id] ?? []),
    ...(project.demo ? [project.demo] : []),
  ].map((url) => canonicalHttpsUrl(url, `${project.id} verified source`));
  assert(
    verified.includes(actual),
    `${context} must use ${project.id}'s verified repository, pinned source, or live URL`,
  );
}

function requireSource(source, project, context) {
  assert(source && typeof source === 'object', `${context} needs a source`);
  requireText(source.label, `${context} source label`);
  requireProjectUrl(source.url, project, `${context} source URL`);
}

assert.equal(
  featuredProjects.length,
  3,
  'Exactly three featured projects are required',
);
assert.equal(
  moreProjects.length,
  7,
  'Exactly seven additional projects are currently approved',
);
assert.equal(
  new Set(projects.map((p) => p.id)).size,
  projects.length,
  'Project IDs must be unique',
);
// Keep the owner's excluded project out of browser-facing source, including
// manual page copy, flow labels, metadata, and any future data additions.
const excludedProject = /\bscar[\s_-]*os\b/i;
const sourceRoot = resolve(root, 'src');
for (const file of await readdir(sourceRoot, { recursive: true })) {
  if (!/\.(?:jsx?|tsx?|json|css)$/.test(file)) continue;
  const source = await readFile(resolve(sourceRoot, file), 'utf8');
  assert(
    !excludedProject.test(source),
    `Excluded project must not appear in public portfolio source: src/${file}`,
  );
}

for (const project of projects) {
  const repository = new URL(project.repo);
  assert.equal(repository.protocol, 'https:');
  assert.equal(repository.host, 'github.com');
  assert.equal(
    repository.pathname.split('/').filter(Boolean).length,
    2,
    'Project code must link to its repository',
  );
  assert(
    project.built && project.problem && project.contribution,
    'Project needs a problem, implementation and contribution',
  );
  if (project.image) {
    assert(project.image.startsWith('/projects/'), 'Project screenshot must be a local genuine asset');
    const file = resolve(root, 'public', project.image.slice(1));
    assert((await stat(file)).size > 1000, 'Screenshot file must exist');
    const bytes = await readFile(file);
    assert((bytes[0] === 0xff && bytes[1] === 0xd8) || bytes.subarray(1, 4).toString() === 'PNG', 'Expected a genuine raster screenshot');
  } else {
    assert(['public', 'private'].includes(project.repositoryVisibility), 'Missing imagery must have explicit repository visibility');
    assert.equal(project.previewKind, 'implementation', 'Never present an implementation overview as a screenshot');
    assert(project.previewItems?.length >= 2, 'An overview needs verified implementation topics');
    for (const item of project.previewItems) requireText(item, 'Overview topic');
    requireText(project.notice, 'Project availability notice');
    assert.equal(project.demo, null, 'Do not invent an unverified demo for an implementation overview');
  }
  if (project.demo) {
    const demo = new URL(project.demo);
    assert.equal(demo.protocol, 'https:');
    assert(
      !demo.hostname.includes('kamrandev.me'),
      'Project demo must not return to the portfolio',
    );
  }
  assert(
    project.evidence?.length,
    'Project needs supporting implementation evidence',
  );
  for (const url of project.evidence) requireProjectUrl(url, project, `${project.id} implementation evidence`);
}

for (const project of featuredProjects) {
  assert(
    Object.hasOwn(projectExperiences, project.id),
    `${project.id} needs a project workflow`,
  );
}
for (const [projectId, experience] of Object.entries(projectExperiences)) {
  const project = projectsById.get(projectId);
  assert(project, `Workflow references unknown project ${projectId}`);
  requireText(experience.overview, `${projectId} overview`);
  assert(
    Array.isArray(experience.steps) &&
      experience.steps.length >= 3 &&
      experience.steps.length <= 4,
    `${projectId} workflow needs 3–4 steps`,
  );
  for (const field of ['id', 'title']) {
    const values = experience.steps.map((step) => {
      requireText(step[field], `${projectId} step ${field}`);
      return step[field].trim().toLowerCase();
    });
    assert.equal(
      new Set(values).size,
      values.length,
      `${projectId} step ${field}s must be unique`,
    );
  }
  for (const step of experience.steps) {
    const context = `${projectId} step ${step.id}`;
    for (const field of ['label', 'title', 'description', 'input', 'output']) {
      requireText(step[field], `${context} ${field}`);
    }
    requireSource(step.source, project, context);
  }
  assert(
    Array.isArray(experience.decisions) && experience.decisions.length > 0,
    `${projectId} needs documented decisions`,
  );
  for (const decision of experience.decisions) {
    requireText(decision.title, `${projectId} decision title`);
    requireText(decision.detail, `${projectId} decision detail`);
    requireSource(
      decision.source,
      project,
      `${projectId} decision ${decision.title}`,
    );
  }
  assert(
    Array.isArray(experience.evidence) && experience.evidence.length > 0,
    `${projectId} needs workflow evidence`,
  );
  for (const evidence of experience.evidence) {
    requireText(evidence.label, `${projectId} evidence label`);
    requireText(evidence.kind, `${projectId} evidence kind`);
    requireProjectUrl(
      evidence.url,
      project,
      `${projectId} evidence ${evidence.label}`,
    );
  }
}

assert(
  Array.isArray(skillGroups) && skillGroups.length > 0,
  'Skill groups are required',
);
const skillLabels = [];
for (const group of skillGroups) {
  for (const field of ['id', 'title', 'icon']) {
    requireText(group[field], `Skill group ${field}`);
  }
  assert(
    Array.isArray(group.items) && group.items.length > 0,
    `${group.id} needs skills`,
  );
  for (const label of group.items) {
    requireText(label, `${group.id} skill label`);
    skillLabels.push(label);
    assert(
      Object.hasOwn(skillEvidence, label),
      `${label} needs project evidence`,
    );
  }
}
assert.equal(
  new Set(skillGroups.map((group) => group.id)).size,
  skillGroups.length,
  'Skill group IDs must be unique',
);
assert.equal(
  new Set(skillLabels).size,
  skillLabels.length,
  'Skill labels must be unique',
);
for (const label of [
  'Python',
  'JavaScript',
  'TypeScript',
  'React',
  'Next.js',
  'Node.js',
  'AI / ML',
  'NLP',
  'LLM integrations',
  'FastAPI',
  'PostgreSQL',
  'Supabase',
  'Git',
  'GitHub',
  'Vercel',
]) {
  assert(
    skillLabels.includes(label),
    `Existing skill ${label} must remain represented`,
  );
}
for (const [label, evidence] of Object.entries(skillEvidence)) {
  assert(
    skillLabels.includes(label),
    `Evidence refers to unlisted skill ${label}`,
  );
  requireText(evidence.summary, `${label} evidence summary`);
  const { entries } = evidence;
  assert(
    Array.isArray(entries) && entries.length > 0,
    `${label} needs evidence entries`,
  );
  for (const entry of entries) {
    const project = projectsById.get(entry.projectId);
    assert(
      project,
      `${label} evidence references unknown project ${entry.projectId}`,
    );
    requireText(entry.description, `${label} evidence description`);
    requireSource(entry.source, project, `${label} / ${entry.projectId}`);
  }
}

assert.equal(
  new Set(contributions.map((p) => p.url)).size,
  contributions.length,
  'PRs must be unique',
);
for (const pr of contributions) {
  assert(pr.url.endsWith('/pull/' + pr.number));
  assert(
    pr.merged
      ? pr.state === 'closed' && Boolean(pr.mergedAt)
      : pr.state === 'open' && !pr.mergedAt,
    'PR status must match the verified record',
  );
}
for (const certificate of certificates) {
  assert(
    certificate.url === null || new URL(certificate.url).protocol === 'https:',
    'Never render a placeholder verification link',
  );
}
const app = await readFile(resolve(root, 'src/App.tsx'), 'utf8');
assert(
  !app.includes('<LoadingScreen'),
  'Do not gate portfolio content behind a loader',
);
assert.match(
  app,
  /<\/main>[\s\S]*?<Footer onInstall=\{install\.request\} \/>[\s\S]*?<ScrollToTop \/>[\s\S]*?\{intro\.show && <IntroScreen onDismiss=\{intro\.dismiss\} \/>\}/,
  'The session intro must remain an overlay after the mounted portfolio',
);
assert(!app.includes('<GitHubStats'), 'Avoid incomplete aggregate metrics');
const html = await readFile(resolve(root, 'index.html'), 'utf8');
assert(html.includes('<html lang="en">'), 'Document language is required');
assert(
  !excludedProject.test(html),
  'Excluded project must not appear in the public HTML entry',
);
const resume = await readFile(resolve(root, 'public/Kamran-Khan-Resume.pdf'));
assert.equal(resume.subarray(0, 5).toString(), '%PDF-', 'The resume download must be a real PDF asset');
console.log(
  'Content checks passed: 3 featured projects, ' +
    moreProjects.length +
    ' additional projects, ' +
    contributions.length +
    ' individually verified PRs, ' +
    certificates.length +
    ' coursework entries, ' +
    Object.keys(projectExperiences).length +
    ' complete workflows, and ' +
    skillLabels.length +
    ' mapped skills; screenshot assets and resume download present.',
);
