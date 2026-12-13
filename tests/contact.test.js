import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CONTACT_EMAIL,
  CONTACT_TEMPLATES,
  applyContactTemplate,
  buildContactMailto,
  formatContactBody,
  formatContactClipboard,
  hasPersonalizedDraft,
  validateContact,
} from '../src/lib/contact.js';

const validDraft = Object.freeze({
  name: 'Ayesha Khan',
  email: 'ayesha+projects@example.com',
  subject: 'A research & engineering project',
  message: 'Hi Kamran,\n\nCould we discuss a project?',
});

test('validation reports every missing field in the order the form presents them', () => {
  assert.deepEqual(
    Object.keys(
      validateContact({ name: ' ', email: '\t', subject: '', message: '\n' }),
    ),
    ['name', 'email', 'subject', 'message'],
  );
  assert.deepEqual(validateContact(validDraft), {});
});

test('validation rejects malformed reply addresses and multiline subjects', () => {
  for (const email of [
    'missing-at.example.com',
    'two@@example.com',
    'a b@example.com',
    'a@example',
    'a@example.com\r\nbcc:someone@example.com',
  ]) {
    assert.ok(validateContact({ ...validDraft, email }).email, email);
  }
  assert.ok(
    validateContact({ ...validDraft, subject: 'A project\nAnother header' })
      .subject,
  );
  assert.deepEqual(
    validateContact({
      ...validDraft,
      email: '  ayesha+projects@example.co.uk  ',
    }),
    {},
  );
});

test('mailto keeps Unicode and reserved punctuation inside the encoded subject and body', () => {
  const draft = Object.freeze({
    ...validDraft,
    subject: 'Research + AI? Budget 50% & next steps #1',
    message:
      'Hi Kamran — السلام علیکم\nUse A&B, +, # and ? literally.\nhttps://example.com/?x=1&y=2',
  });
  const url = new URL(buildContactMailto(draft));
  assert.equal(url.protocol, 'mailto:');
  assert.equal(url.pathname, CONTACT_EMAIL);
  assert.deepEqual([...url.searchParams.keys()], ['subject', 'body']);
  assert.equal(url.searchParams.get('subject'), draft.subject);
  assert.equal(
    url.searchParams.get('body'),
    `${draft.message.replace(/\n/g, '\r\n')}\r\n\r\n—\r\n${draft.name}\r\n${draft.email}`,
  );
});

test('a supplied header-like subject cannot introduce extra mailto recipients', () => {
  const url = new URL(
    buildContactMailto({
      ...validDraft,
      subject: 'Hello\r\nBcc: other@example.com&cc=another@example.com',
    }),
  );
  assert.deepEqual([...url.searchParams.keys()], ['subject', 'body']);
  assert.equal(url.searchParams.has('bcc'), false);
  assert.equal(url.searchParams.has('cc'), false);
  assert.doesNotMatch(url.searchParams.get('subject'), /[\r\n]/);
  assert.equal(url.pathname, CONTACT_EMAIL);
});

test('draft formatting normalizes line endings and never mutates or clears input', () => {
  const draft = Object.freeze({
    ...validDraft,
    message: 'First line\r\nSecond line\rThird line',
  });
  const before = { ...draft };
  assert.match(
    formatContactBody(draft),
    /^First line\nSecond line\nThird line\n\n—\nAyesha Khan\nayesha\+projects@example.com$/,
  );
  buildContactMailto(draft);
  const copied = formatContactClipboard(draft);
  assert.ok(
    copied.startsWith(`To: ${CONTACT_EMAIL}\nSubject: ${draft.subject}\n\n`),
  );
  assert.ok(copied.includes('First line\nSecond line\nThird line'));
  assert.deepEqual(draft, before);
});

test('all four templates have different subjects and preserve identity fields', () => {
  assert.deepEqual(
    CONTACT_TEMPLATES.map((template) => template.id),
    ['internship', 'freelance', 'collaboration', 'open-source'],
  );
  assert.equal(
    new Set(CONTACT_TEMPLATES.map((template) => template.subject)).size,
    4,
  );
  for (const template of CONTACT_TEMPLATES) {
    const next = applyContactTemplate(validDraft, template.id);
    assert.notEqual(next, validDraft);
    assert.equal(next.name, validDraft.name);
    assert.equal(next.email, validDraft.email);
    assert.equal(next.subject, template.subject);
    assert.equal(next.message, template.message);
  }
  assert.equal(validDraft.subject, 'A research & engineering project');
  assert.throws(() => applyContactTemplate(validDraft, 'unknown'), RangeError);
});

test('template replacement protection detects edits but allows blank or untouched drafts', () => {
  assert.equal(
    hasPersonalizedDraft(
      {
        name: 'Already entered',
        email: 'person@example.com',
        subject: ' ',
        message: '',
      },
      null,
    ),
    false,
  );
  assert.equal(hasPersonalizedDraft(validDraft, null), true);
  const templateDraft = applyContactTemplate(validDraft, 'internship');
  assert.equal(hasPersonalizedDraft(templateDraft, 'internship'), false);
  assert.equal(
    hasPersonalizedDraft(
      { ...templateDraft, subject: 'Internship at our team' },
      'internship',
    ),
    true,
  );
  assert.equal(
    hasPersonalizedDraft(
      {
        ...templateDraft,
        message: `${templateDraft.message}\nOur start date is February.`,
      },
      'internship',
    ),
    true,
  );
});

test('copy formatting supports a partial draft without undefined identity text', () => {
  const copied = formatContactClipboard({ message: 'Let’s discuss this.' });
  assert.ok(copied.endsWith('Let’s discuss this.'));
  assert.doesNotMatch(copied, /undefined|null/);
});
