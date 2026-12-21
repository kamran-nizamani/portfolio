import { featuredProjects, moreProjects } from '../data/portfolio.js';

export const CONTACT_EMAIL = 'kamrannizamani35@gmail.com';

export const CONTACT_TEMPLATES = Object.freeze([
  Object.freeze({
    id: 'internship',
    label: 'Internship',
    subject: 'Internship opportunity',
    message:
      'Hi Kamran,\n\nI would like to discuss an internship opportunity.\n\nCompany / team:\nRole and work involved:\nLocation or remote arrangement:\nExpected start date:\n\nLet me know if you would be interested in a conversation.',
  }),
  Object.freeze({
    id: 'freelance',
    label: 'Freelance project',
    subject: 'Freelance project inquiry',
    message:
      'Hi Kamran,\n\nI have a project I would like to discuss with you.\n\nWhat we are building:\nThe problem it should solve:\nScope and deliverables:\nTimeline and budget:\n\nI would love to hear how you would approach it.',
  }),
  Object.freeze({
    id: 'collaboration',
    label: 'Collaboration',
    subject: 'An idea for a collaboration',
    message:
      'Hi Kamran,\n\nI have an idea for a collaboration.\n\nA little about me / our team:\nThe idea and who it could help:\nWhat we could work on together:\nA possible next step:\n\nLet me know what you think.',
  }),
  Object.freeze({
    id: 'open-source',
    label: 'Open source',
    subject: 'Open-source contribution or collaboration',
    message:
      'Hi Kamran,\n\nI would like to connect about an open-source project.\n\nRepository / issue link:\nThe problem or proposed improvement:\nHow we could contribute:\nAny useful context:\n\nHappy to discuss the next step.',
  }),
]);

const text = (value) => (typeof value === 'string' ? value : '');
const header = (value) =>
  text(value)
    // eslint-disable-next-line no-control-regex -- Strip control characters from mail headers before encoding the draft.
    .replace(/[\u0000-\u001f\u007f]+/g, ' ')
    .trim();

export function validateContact(draft = {}) {
  const errors = {};
  if (!text(draft.name).trim())
    errors.name = 'Enter your name so I know who to reply to.';
  const email = text(draft.email).trim();
  if (!email) errors.email = 'Enter an email address for replies.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    errors.email = 'Enter a valid email address, such as alex@company.com.';
  if (!text(draft.subject).trim())
    errors.subject = 'Add a subject, or choose a template above.';
  else if (/[\r\n]/.test(draft.subject))
    errors.subject = 'Keep the subject on a single line.';
  if (!text(draft.message).trim())
    errors.message = 'Write a short message about what you have in mind.';
  return errors;
}

export function applyContactTemplate(draft, templateId) {
  const template = CONTACT_TEMPLATES.find((item) => item.id === templateId);
  if (!template)
    throw new RangeError(`Unknown contact template: ${templateId}`);
  return applyContactContent(draft, template);
}

export function applyContactContent(draft, content) {
  if (
    !content ||
    typeof content.subject !== 'string' ||
    typeof content.message !== 'string'
  )
    return draft;
  return { ...draft, subject: content.subject, message: content.message };
}

export function getProjectContactTemplate(projectId) {
  if (typeof projectId !== 'string') return null;
  const project =
    featuredProjects.find((item) => item.id === projectId) ??
    moreProjects.find((item) => item.id === projectId);
  if (!project) return null;

  return {
    id: 'collaboration',
    label: 'Collaboration',
    subject: `Collaboration about ${project.name}`,
    message:
      `Hi Kamran,\n\nI would like to discuss ${project.name}.\n` +
      `Repository: ${project.repo}\n\n` +
      'A little about me / our team:\n' +
      'What interested me about this project:\n' +
      'What we could work on together:\n' +
      'A possible next step:\n\nLet me know what you think.',
    project: {
      id: project.id,
      name: project.name,
      repo: project.repo,
      repositoryVisibility: project.repositoryVisibility ?? 'public',
    },
  };
}

// Store the exact subject/message last applied, including project drafts. The
// template ID alone cannot distinguish a project draft from plain Collaboration.
export function hasPersonalizedDraft(draft, baselineOrTemplateId) {
  const subject = text(draft.subject);
  const message = text(draft.message);
  if (!subject.trim() && !message.trim()) return false;
  const baseline =
    typeof baselineOrTemplateId === 'string'
      ? CONTACT_TEMPLATES.find((item) => item.id === baselineOrTemplateId)
      : baselineOrTemplateId;
  return (
    !baseline || subject !== baseline.subject || message !== baseline.message
  );
}

export function prepareProjectContact(draft, baseline, projectId) {
  const template = getProjectContactTemplate(projectId);
  if (!template) return null;
  return {
    template,
    requiresConfirmation: hasPersonalizedDraft(draft, baseline),
  };
}

/** @param {string | number | null} [handledRequestId] */
export function prepareProjectContactRequest(
  draft,
  baseline,
  projectRequest,
  handledRequestId = null,
) {
  const requestId = projectRequest?.requestId;
  const validRequestId =
    (typeof requestId === 'number' && Number.isFinite(requestId)) ||
    (typeof requestId === 'string' && requestId.trim().length > 0);
  if (!validRequestId || requestId === handledRequestId) return null;

  const prepared = prepareProjectContact(
    draft,
    baseline,
    projectRequest.projectId,
  );
  return prepared ? { ...prepared, requestId } : null;
}

export function formatContactBody(draft) {
  const message = text(draft.message).replace(/\r\n?/g, '\n').trim();
  const signature = [text(draft.name).trim(), text(draft.email).trim()].filter(
    Boolean,
  );
  return signature.length
    ? `${message}\n\n—\n${signature.join('\n')}`
    : message;
}

export function buildContactMailto(draft) {
  const subject = encodeURIComponent(header(draft.subject));
  const body = encodeURIComponent(
    formatContactBody(draft).replace(/\n/g, '\r\n'),
  );
  return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
}

export function formatContactClipboard(draft) {
  return `To: ${CONTACT_EMAIL}\nSubject: ${header(draft.subject)}\n\n${formatContactBody(draft)}`;
}
