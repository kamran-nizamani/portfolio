import test from 'node:test';
import assert from 'node:assert/strict';
import { featuredProjects, moreProjects } from '../src/data/portfolio.js';
import {
  CONTACT_TEMPLATES,
  applyContactContent,
  applyContactTemplate,
  buildContactMailto,
  formatContactClipboard,
  getProjectContactTemplate,
  hasPersonalizedDraft,
  prepareProjectContact,
  prepareProjectContactRequest,
} from '../src/lib/contact.js';

const visitor = Object.freeze({
  name: 'Ayesha Khan',
  email: 'ayesha+projects@example.com',
  subject: '',
  message: '',
});

test('project drafts name the selected project and its canonical repository', () => {
  const projects = [...featuredProjects, ...moreProjects];
  const subjects = new Set();
  for (const project of projects) {
    const template = getProjectContactTemplate(project.id);
    assert.equal(template.id, 'collaboration');
    assert.equal(template.label, 'Collaboration');
    assert.deepEqual(template.project, {
      id: project.id,
      name: project.name,
      repo: project.repo,
      repositoryVisibility: project.repositoryVisibility ?? 'public',
    });
    assert.ok(template.subject.includes(project.name));
    assert.ok(template.message.includes(project.name));
    assert.ok(template.message.includes(`Repository: ${project.repo}`));
    subjects.add(template.subject);
  }
  assert.equal(subjects.size, projects.length);
});

test('private repository context comes from trusted project data and keeps draft protection', () => {
  // Test generic private-project support without publishing a fixture project.
  const project = Object.freeze({
    id: 'private-project-fixture',
    name: 'Private test project',
    repo: 'https://github.com/example/private-project-fixture',
    repositoryVisibility: 'private',
  });
  const personalized = Object.freeze({
    ...visitor,
    subject: 'Our existing proposal',
    message: 'Please keep the details I already wrote.',
  });
  const fixtureIndex = moreProjects.length;
  moreProjects.push(project);
  try {
    const request = prepareProjectContactRequest(personalized, null, {
      projectId: project.id,
      requestId: 'private-project-navigation',
      repositoryVisibility: 'public',
    });

    assert.equal(request.template.project.repositoryVisibility, 'private');
    assert.equal(request.template.project.repo, project.repo);
    assert.equal(request.requiresConfirmation, true);
    assert.equal(personalized.message, 'Please keep the details I already wrote.');

    const applied = applyContactContent(personalized, request.template);
    assert.equal(applied.name, personalized.name);
    assert.equal(applied.email, personalized.email);
    assert.equal(hasPersonalizedDraft(applied, request.template), false);
    assert.equal(
      getProjectContactTemplate(featuredProjects[0].id).project.repositoryVisibility,
      'public',
    );
  } finally {
    moreProjects.splice(fixtureIndex, 1);
  }
});

test('unknown project IDs are ignored without treating arbitrary input as a project', () => {
  for (const id of [
    '',
    'unknown-project',
    'scar-os',
    '__proto__',
    'https://example.com/project',
    null,
    undefined,
    { id: 'agentiq', name: 'Untrusted name', repo: 'https://example.com' },
  ]) {
    assert.equal(getProjectContactTemplate(id), null);
    assert.equal(prepareProjectContact(visitor, null, id), null);
    assert.equal(
      prepareProjectContactRequest(visitor, null, {
        projectId: id,
        requestId: 'known-location',
      }),
      null,
    );
  }
  assert.equal(applyContactContent(visitor, null), visitor);
  assert.deepEqual(visitor, {
    name: 'Ayesha Khan',
    email: 'ayesha+projects@example.com',
    subject: '',
    message: '',
  });
});

test('untouched standard and project drafts can change projects without losing identity', () => {
  const standard = CONTACT_TEMPLATES.find((item) => item.id === 'internship');
  let draft = applyContactTemplate(visitor, standard.id);
  let baseline = standard;

  for (const project of [featuredProjects[0], moreProjects[0]]) {
    const request = prepareProjectContact(draft, baseline, project.id);
    assert.equal(request.requiresConfirmation, false);
    draft = applyContactContent(draft, request.template);
    baseline = request.template;
    assert.equal(draft.name, visitor.name);
    assert.equal(draft.email, visitor.email);
    assert.equal(hasPersonalizedDraft(draft, baseline), false);
  }

  // Switching away from project context to a standard template is safe too.
  assert.equal(hasPersonalizedDraft(draft, baseline), false);
  const standardAgain = applyContactTemplate(draft, 'freelance');
  assert.equal(standardAgain.name, visitor.name);
  assert.equal(standardAgain.email, visitor.email);
});

test('editing either subject or message protects a project draft; identity edits do not', () => {
  const baseline = getProjectContactTemplate(featuredProjects[0].id);
  const untouched = applyContactContent(visitor, baseline);

  for (const changes of [
    { subject: 'A specific collaboration proposal' },
    { message: `${untouched.message}\nWe are available next month.` },
    { subject: '' },
    { message: '' },
  ]) {
    const personalized = Object.freeze({ ...untouched, ...changes });
    const before = { ...personalized };
    const request = prepareProjectContact(
      personalized,
      baseline,
      moreProjects[0].id,
    );
    assert.equal(request.requiresConfirmation, true);
    assert.deepEqual(personalized, before);
  }

  const newIdentity = {
    ...untouched,
    name: 'Ayesha and team',
    email: 'team@example.com',
  };
  assert.equal(
    prepareProjectContact(newIdentity, baseline, moreProjects[0].id)
      .requiresConfirmation,
    false,
  );
});

test('applying a pending project draft preserves identity entered after the choice appeared', () => {
  const personalized = Object.freeze({
    ...visitor,
    subject: 'Our existing proposal',
    message: 'A proposal we have already written.',
  });
  const pending = prepareProjectContact(
    personalized,
    null,
    featuredProjects[1].id,
  );
  assert.equal(pending.requiresConfirmation, true);

  const latest = Object.freeze({
    ...personalized,
    name: 'Ayesha and Bilal',
    email: 'collaboration@example.com',
  });
  const applied = applyContactContent(latest, pending.template);
  assert.equal(applied.name, latest.name);
  assert.equal(applied.email, latest.email);
  assert.equal(applied.subject, pending.template.subject);
  assert.equal(applied.message, pending.template.message);
  assert.equal(latest.subject, 'Our existing proposal');
  assert.equal(latest.message, 'A proposal we have already written.');
  assert.equal(personalized.email, visitor.email);
});

test('repeated requests for a project allow untouched drafts and still protect later edits', () => {
  const projectId = featuredProjects[0].id;
  const first = prepareProjectContact(visitor, null, projectId);
  const draft = applyContactContent(visitor, first.template);

  const repeated = prepareProjectContact(draft, first.template, projectId);
  assert.equal(repeated.requiresConfirmation, false);
  assert.deepEqual(repeated.template, first.template);

  const edited = {
    ...draft,
    message: `${draft.message}\nMy additional detail.`,
  };
  assert.equal(
    prepareProjectContact(edited, first.template, projectId)
      .requiresConfirmation,
    true,
  );
  assert.ok(edited.message.endsWith('My additional detail.'));
});

test('project names with reserved punctuation and repository links survive email and copy formatting', () => {
  const project = featuredProjects.find((item) => item.name.includes('&'));
  assert.ok(project, 'Use a real listed project with reserved punctuation.');
  const template = getProjectContactTemplate(project.id);
  const draft = applyContactContent(visitor, template);
  const url = new URL(buildContactMailto(draft));

  assert.deepEqual([...url.searchParams.keys()], ['subject', 'body']);
  assert.equal(url.searchParams.get('subject'), template.subject);
  assert.ok(url.searchParams.get('body').includes(project.name));
  assert.ok(url.searchParams.get('body').includes(project.repo));
  const copied = formatContactClipboard(draft);
  assert.ok(copied.includes(`Subject: ${template.subject}`));
  assert.ok(copied.includes(`Repository: ${project.repo}`));
  assert.ok(copied.endsWith(`${visitor.name}\n${visitor.email}`));
});

test('project requests accept router location keys and existing finite number IDs', () => {
  for (const requestId of ['default', 'contact-entry-a', '0', 0, 1, -1, 1.5]) {
    const request = prepareProjectContactRequest(visitor, null, {
      requestId,
      projectId: featuredProjects[0].id,
    });
    assert.equal(request.requestId, requestId);
    assert.equal(request.requiresConfirmation, false);
    assert.equal(request.template.project.id, featuredProjects[0].id);
  }
});

test('empty, nonfinite and unsupported request IDs cannot prepare a draft', () => {
  for (const requestId of [
    '',
    ' \t ',
    null,
    undefined,
    NaN,
    Infinity,
    -Infinity,
    true,
    {},
    [],
  ]) {
    assert.equal(
      prepareProjectContactRequest(visitor, null, {
        requestId,
        projectId: featuredProjects[0].id,
      }),
      null,
    );
  }
  assert.equal(prepareProjectContactRequest(visitor, null, null), null);
  assert.equal(prepareProjectContactRequest(visitor, null, undefined), null);
});

test('location keys suppress remount replays while allowing a new same-project request', () => {
  const projectId = featuredProjects[0].id;
  const first = prepareProjectContactRequest(visitor, null, {
    requestId: 'location-a',
    projectId,
  });
  const applied = applyContactContent(visitor, first.template);
  const baseline = Object.freeze({
    subject: first.template.subject,
    message: first.template.message,
  });

  // Contact remounts after visiting another page, while the provider retains
  // these values and the request token. Replaying the same URL entry is a no-op.
  assert.equal(
    prepareProjectContactRequest(
      applied,
      baseline,
      { requestId: 'location-a', projectId },
      'location-a',
    ),
    null,
  );
  assert.equal(
    prepareProjectContactRequest(
      applied,
      baseline,
      { requestId: 'location-b', projectId },
      'location-a',
    ).requiresConfirmation,
    false,
  );

  const personalized = Object.freeze({
    ...applied,
    name: 'Ayesha and team',
    email: 'team@example.com',
    subject: 'Our proposal after reviewing the project',
    message: `${applied.message}\nOur availability is next month.`,
  });
  const before = { ...personalized };
  assert.equal(
    prepareProjectContactRequest(
      personalized,
      baseline,
      { requestId: 'location-a', projectId },
      'location-a',
    ),
    null,
  );
  const fresh = prepareProjectContactRequest(
    personalized,
    baseline,
    { requestId: 'location-c', projectId },
    'location-a',
  );
  assert.equal(fresh.requiresConfirmation, true);
  assert.deepEqual(personalized, before);
  assert.equal(baseline.subject, first.template.subject);
  assert.equal(baseline.message, first.template.message);
});
