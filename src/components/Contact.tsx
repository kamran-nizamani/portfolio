import Glyph from './Glyph';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useContactDraft, type ContactTemplate } from '../context/ContactDraftContext';
import {
  CONTACT_EMAIL,
  CONTACT_TEMPLATES,
  applyContactContent,
  buildContactMailto,
  formatContactClipboard,
  hasPersonalizedDraft,
  prepareProjectContactRequest,
  validateContact,
} from '../lib/contact';

function MailIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

function CopyIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="8" y="8" width="12" height="12" rx="2" />
      <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" />
    </svg>
  );
}

type FocusIntent = { scroll: boolean } & ({target: 'subject' | 'project' | 'confirmation'} | {target: 'template'; templateId: string});
export default function Contact({ projectRequest, headingLevel = 'h2' }: {
  projectRequest?: {requestId: string; projectId: string}; headingLevel?: 'h1' | 'h2' | 'h3';
}) {
  const {
    draft,
    setDraft,
    activeTemplate,
    setActiveTemplate,
    baseline,
    setBaseline,
    activeProject,
    setActiveProject,
    pendingTemplate,
    setPendingTemplate,
    handledProjectRequestRef,
  } = useContactDraft();
  const Heading = /^h[1-6]$/.test(headingLevel) ? headingLevel : 'h2';
  const [errors, setErrors] = useState<Record<string, string | undefined>>({});
  const [feedback, setFeedback] = useState<{kind: "info" | "success" | "error"; text: string} | null>(null);
  const [copying, setCopying] = useState(false);
  const [focusIntent, setFocusIntent] = useState<FocusIntent | null>(null);
  const fieldsRef = useRef<Record<string, HTMLInputElement | HTMLTextAreaElement | null>>({});
  const templateButtonsRef = useRef<Record<string, HTMLButtonElement | null>>({});
  const confirmRef = useRef<HTMLButtonElement>(null);
  const projectContextRef = useRef<HTMLDivElement>(null);
  const pending = pendingTemplate?.template;
  const projectRequestId = projectRequest?.requestId;
  const requestedProjectId = projectRequest?.projectId;

  const applyTemplate = useCallback((template: ContactTemplate, { scroll = false } = {}) => {
    // Read the latest draft here: identity fields may change while a replacement
    // choice is open. The pending template contains no visitor identity.
    setDraft((previous) => applyContactContent(previous, template));
    setBaseline({ subject: template.subject, message: template.message });
    setActiveTemplate(template.id);
    setActiveProject(template.project ?? null);
    setPendingTemplate(null);
    setErrors((previous) => ({
      ...previous,
      subject: undefined,
      message: undefined,
    }));
    setFeedback({
      kind: 'info',
      text: template.project
        ? `Collaboration draft prepared for ${template.project.name}. Review the subject and message before opening your email app.`
        : 'Template added. Edit the subject and message to make them your own.',
    });
    setFocusIntent({
      target: scroll && template.project ? 'project' : 'subject',
      scroll,
    });
  }, [
    setDraft,
    setBaseline,
    setActiveTemplate,
    setActiveProject,
    setPendingTemplate,
  ]);

  useEffect(() => {
    const request = prepareProjectContactRequest(
      draft,
      baseline,
      { requestId: projectRequestId, projectId: requestedProjectId },
      handledProjectRequestRef.current,
    );
    if (!request) return;
    handledProjectRequestRef.current = request.requestId;

    if (request.requiresConfirmation) {
      setPendingTemplate({ template: request.template, source: 'project' });
      setFeedback(null);
      setFocusIntent({ target: 'confirmation', scroll: true });
    } else {
      applyTemplate(request.template, { scroll: true });
    }
  }, [
    projectRequestId,
    requestedProjectId,
    draft,
    baseline,
    applyTemplate,
    handledProjectRequestRef,
    setPendingTemplate,
  ]);

  useEffect(() => {
    if (!focusIntent) return;
    // Wait for a newly rendered context/confirmation before moving focus. This
    // also lets a project dialog close before handing focus to contact.
    const frame = window.requestAnimationFrame(() => {
      const target =
        focusIntent.target === 'confirmation'
          ? confirmRef.current
          : focusIntent.target === 'project'
            ? projectContextRef.current
            : focusIntent.target === 'template'
              ? templateButtonsRef.current[focusIntent.templateId]
              : fieldsRef.current.subject;
      if (!target) return;
      target.focus({ preventScroll: focusIntent.scroll });
      if (focusIntent.scroll) {
        const reducedMotion = window.matchMedia(
          '(prefers-reduced-motion: reduce)',
        ).matches;
        target.scrollIntoView({
          behavior: reducedMotion ? 'auto' : 'smooth',
          block: 'center',
        });
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, [focusIntent]);

  function updateField(event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = event.target;
    if (name !== 'name' && name !== 'email' && name !== 'subject' && name !== 'message') return;
    const nextDraft = { ...draft, [name]: value };
    setDraft(nextDraft);
    setFeedback(null);
    if (errors[name]) {
      const nextError = validateContact(nextDraft)[name];
      setErrors((previous) => ({ ...previous, [name]: nextError }));
    }
  }

  function chooseTemplate(id: string) {
    const template = CONTACT_TEMPLATES.find((item) => item.id === id);
    if (!template) return;
    if (hasPersonalizedDraft(draft, baseline)) {
      setPendingTemplate({ template, source: 'template' });
      setFeedback(null);
      setFocusIntent({ target: 'confirmation', scroll: false });
      return;
    }
    applyTemplate(template);
  }

  function keepDraft() {
    const selection = pendingTemplate;
    setPendingTemplate(null);
    setFeedback({
      kind: 'info',
      text:
        selection?.source === 'project'
          ? `Kept your draft. The suggested ${selection.template.project?.name} draft was not applied.`
          : 'Kept your subject and message unchanged.',
    });
    setFocusIntent(
      selection?.source === 'template'
        ? {
            target: 'template',
            templateId: selection.template.id,
            scroll: false,
          }
        : { target: 'subject', scroll: false },
    );
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateContact(draft);
    setErrors(nextErrors);
    const firstInvalid = Object.keys(nextErrors)[0];

    if (firstInvalid) {
      setFeedback({
        kind: 'error',
        text: 'Please check the highlighted fields before opening your email draft.',
      });
      fieldsRef.current[firstInvalid]?.focus();
      return;
    }

    try {
      window.location.href = buildContactMailto(draft);
      setFeedback({
        kind: 'info',
        text: 'Review and send the draft in your email app. If no app opened, use Copy message and paste it into your email service.',
      });
    } catch {
      setFeedback({
        kind: 'error',
        text: 'Your email app could not be opened. Use Copy message to keep going; your draft is still here.',
      });
    }
  }

  async function copyMessage() {
    if (!draft.message.trim()) {
      setErrors((previous) => ({
        ...previous,
        message: 'Write a short message about what you have in mind.',
      }));
      fieldsRef.current.message?.focus();
      return;
    }

    setCopying(true);
    try {
      if (!navigator.clipboard?.writeText)
        throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(formatContactClipboard(draft));
      setFeedback({
        kind: 'success',
        text: 'Copied the email address, subject, and message. Paste them into your email app when you are ready.',
      });
    } catch {
      setFeedback({
        kind: 'error',
        text: 'Clipboard access is unavailable. Select and copy the text from the fields manually; your draft is still here.',
      });
    } finally {
      setCopying(false);
    }
  }

  function fieldProps(name: keyof typeof draft) {
    return {
      id: `contact-${name}`,
      name,
      value: draft[name],
      onChange: updateField,
      ref: (element: HTMLInputElement | HTMLTextAreaElement | null) => {
        fieldsRef.current[name] = element;
      },
      required: true,
      'aria-invalid': errors[name] ? true : undefined,
      'aria-describedby': errors[name] ? `contact-${name}-error` : undefined,
    };
  }

  function fieldError(name: keyof typeof draft) {
    return errors[name] ? (
      <p id={`contact-${name}-error`} className="field-error">
        {errors[name]}
      </p>
    ) : null;
  }

  return (
    <section
      id="contact"
      className="contact-section section"
      aria-labelledby="contact-heading"
    >
      <div className="shell">
        <div className="contact-grid">
          <div className="contact-copy">
            <Heading id="contact-heading" className="section-heading">
              Send a <em>message.</em>
            </Heading>
            <a href={`mailto:${CONTACT_EMAIL}`}>
              {CONTACT_EMAIL} <MailIcon />
            </a>
            <p className="form-note">
              Sukkur, Pakistan · UTC+5
            </p>
            <div className="form-actions">
              <a className="button button-quiet" href="https://www.linkedin.com/in/kamran-khan22" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a
                className="button button-quiet"
                href="https://github.com/kamran-nizamani"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub <Glyph name="github" size={18} />
              </a>
            </div>
          </div>

          <div className="contact-panel" data-depth-card="contact">
            <fieldset className="contact-templates">
              <legend>What’s this about?</legend>
              {CONTACT_TEMPLATES.map((template) => (
                <button
                  key={template.id}
                  ref={(element) => {
                    templateButtonsRef.current[template.id] = element;
                  }}
                  type="button"
                  className={`template-button${activeTemplate === template.id ? ' is-active' : ''}`}
                  aria-pressed={activeTemplate === template.id}
                  onClick={() => chooseTemplate(template.id)}
                >
                  {template.label}
                </button>
              ))}
            </fieldset>

            {activeProject && (
              <p
                id="contact-project-context"
                ref={projectContextRef}
                tabIndex={-1}
                className="contact-project-context form-status"
                data-state="info"
              >
                <span>
                  Discussing <strong>{activeProject.name}</strong>
                </span>
                {activeProject.repositoryVisibility === 'private' ? (
                  <span>Private repository</span>
                ) : (
                  <a
                    href={activeProject.repo ?? undefined}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View source <Glyph name="github" size={15} />
                  </a>
                )}
              </p>
            )}

            {pending && (
              <div
                className="form-status"
                role="group"
                aria-labelledby="template-confirm-title"
              >
                <p id="template-confirm-title">
                  {pending.project ? (
                    <>
                      Apply a collaboration draft about{' '}
                      {pending.project.repositoryVisibility === 'private' ? (
                        <>
                          <strong>{pending.project.name}</strong> (private repository)
                        </>
                      ) : (
                        <a
                          href={pending.project.repo ?? undefined}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {pending.project.name}
                        </a>
                      )}
                      ? This replaces your subject and message. Your name and
                      email will stay.
                    </>
                  ) : (
                    <>
                      Replace your subject and message with the{' '}
                      {pending.label.toLowerCase()} template? Your name and
                      email will stay.
                    </>
                  )}
                </p>
                <div className="form-actions">
                  <button
                    ref={confirmRef}
                    type="button"
                    className="button button-secondary"
                    aria-describedby="template-confirm-title"
                    onClick={() => applyTemplate(pending)}
                  >
                    {pending.project ? 'Apply project draft' : 'Apply template'}
                  </button>
                  <button
                    type="button"
                    className="button button-quiet"
                    onClick={keepDraft}
                  >
                    Keep my draft
                  </button>
                </div>
              </div>
            )}

            <form
              className="contact-form"
              aria-label="Prepare an email to Kamran"
              aria-describedby="contact-email-note"
              onSubmit={handleSubmit}
              noValidate
            >
              <div className="form-grid">
                <div className="field">
                  <label htmlFor="contact-name">Your name</label>
                  <input
                    {...fieldProps('name')}
                    type="text"
                    autoComplete="name"
                    placeholder="Alex Morgan"
                  />
                  {fieldError('name')}
                </div>
                <div className="field">
                  <label htmlFor="contact-email">Your email</label>
                  <input
                    {...fieldProps('email')}
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="alex@company.com"
                  />
                  {fieldError('email')}
                </div>
              </div>
              <div className="field">
                <label htmlFor="contact-subject">Subject</label>
                <input
                  {...fieldProps('subject')}
                  type="text"
                  placeholder="A little context for your message"
                />
                {fieldError('subject')}
              </div>
              <div className="field">
                <label htmlFor="contact-message">Your message</label>
                <textarea
                  {...fieldProps('message')}
                  rows={7}
                  placeholder="The idea, the timing, and how I can help…"
                />
                {fieldError('message')}
              </div>
              <p id="contact-email-note" className="form-note">
                Your email app opens a draft for review. Nothing is sent automatically.
              </p>
              <div className="form-actions">
                <button type="submit" className="button button-primary">
                  Open email draft <MailIcon />
                </button>
                <button
                  type="button"
                  className="button button-secondary"
                  onClick={copyMessage}
                  disabled={copying}
                >
                  <CopyIcon /> {copying ? 'Copying…' : 'Copy message'}
                </button>
              </div>
              <div
                className="form-status"
                role="status"
                aria-live="polite"
                aria-atomic="true"
                data-state={feedback?.kind}
              >
                {feedback && <p>{feedback.text}</p>}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
