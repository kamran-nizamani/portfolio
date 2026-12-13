# Kamran Khan — Portfolio V2

A personal portfolio for selected software projects, open-source contributions, and internship or collaboration opportunities. V2 presents the work with actual application screenshots, specific contribution descriptions, and direct links to supporting source code.

**Release review:** the desktop and responsive previews were approved on 13 December 2026. The existing GitHub Pages workflow validates the source and publishes the production build from `main`. See the [validation record](docs/preview-validation.md) for the checks and their scope.

## Architecture

The existing **React 18 + Vite** application now uses **React Router** for **seven main pages and five project detail pages**, each with its own URL. Pages are rendered by React; a post-build script generates separate HTML entry files with route-specific metadata for static hosting. Shared components remain in `src/components`, route pages live in `src/pages`, and styling lives in `src/index.css`. Tailwind/PostCSS remain configured. Framer Motion, Lenis, and a deferred Three.js scene support the interface.

| Route | Content |
| --- | --- |
| `/` | Introduction, selected work, and links into the portfolio. |
| `/projects` | Project collection with screenshots, source links, and contribution summaries. |
| `/open-source` | Selected pull requests with individually checked status. |
| `/about` | Background, interests, and related pages. |
| `/skills` | Five technology groups with 15 selectable project-evidence mappings. |
| `/learning` | Recorded coursework and verification limits. |
| `/contact` | Editable email drafts, templates, and project-specific context. |
| `/projects/:projectId` | Five detail pages: `agentiq`, `repopilot`, `intelligentquery`, `apiforge`, and `amanatvote`. |

The site includes:

- An immediately available introduction and portrait, with optional orbital animation and a pause control.
- Three featured project detail pages with case studies and four-step implementation walkthroughs; two additional detail pages with contribution and scope evidence. Actual screenshots and source links accompany the project collection.
- Individually checked pull-request examples, separating merged and open work.
- A concise biography, interactive skill evidence, and a course record. Technology choices link to project detail pages and remain selected when navigating back.
- Four contact templates plus project-specific Collaboration drafts, inline validation, protected personalized text, and a clipboard alternative to opening an email app. Draft text and its applied-template baseline survive navigation through an in-memory provider; a full reload resets them. Visitor text is not saved to browser storage or a server.

This is a static frontend. The contact form prepares an email draft for the visitor to review and send in an email app; it does not send email through a server.

## Run locally

Use **Node.js 22.12.0 or newer**, as declared in `package.json`, and npm.

```bash
npm ci
npm run dev
```

Vite prints the local development URL. To build and inspect the static output:

```bash
npm run build
npm run preview
```

The production output is written to `dist/`. `npm run build` runs Vite and then `scripts/build-route-pages.mjs`, producing **12 route entry HTML files**, a separate **`404.html`**, and a route-derived **`sitemap.xml`**. The entries share the application bundle; they are not server-rendered page content. The Vite configuration uses `base: '/'`, so asset paths assume hosting at the domain root.

## Checks

| Command                 | Purpose                                                              |
| ----------------------- | -------------------------------------------------------------------- |
| `npm run typecheck`     | Run TypeScript without emitting files.                               |
| `npm test`              | Run 24 Node tests for contact behavior, project requests, scene lifecycle, and route generation. |
| `npm run check:content` | Run the portfolio content and asset check.                           |
| `npm run build`         | Create the production bundle, static route entries, sitemap, and 404 entry. |
| `npm run check`         | Run type checking, tests, content checks, and the build in sequence. |

## Content and assets

| Location                                                          | Responsibility                                                                                      |
| ----------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| `src/App.jsx`, `src/pages/`                                       | React Router page composition, navigation, and smooth-scroll lifecycle.                            |
| `src/data/routes.js`, `src/components/RouteEffects.jsx`            | Route metadata, legacy-link handling, and navigation focus/scroll behavior.                         |
| `scripts/build-route-pages.mjs`                                  | Static HTML entry generation, sitemap, and 404 metadata.                                            |
| `src/data/portfolio.js`                                           | Project descriptions, contribution attribution, PR status, course entries, and evidence URLs.       |
| `src/data/experiences.js`, `src/components/ProjectExperience.jsx` | Source-backed workflow steps, case-study decisions, skill evidence, and accessible step navigation. |
| `src/components/Hero.jsx`, `hero3d.js`                            | Portrait presentation and the deferred orbital scene.                                               |
| `src/components/Contact.jsx`, `src/lib/contact.js`                | Contact interaction, editable templates, validation, and email/clipboard formatting.                |
| `src/context/ContactDraftContext.jsx`                            | In-memory draft, exact baseline, template/project context, and pending replacement state across routes. |
| `src/index.css`                                                   | Layout, typography, responsive styles, and motion preferences.                                      |
| `public/projects/`                                                | Actual application screenshots; provenance is recorded in the verification documentation.           |
| `docs/verification-featured.json`, `docs/verification-more.json`  | Dated source, attribution, live-check, and screenshot records.                                      |

The evidence snapshot is dated **13 December 2026**. Live checks cover the specific observations recorded in [Content verification](docs/content-verification.md); they do not establish complete end-to-end functionality.

The new walkthroughs explain the inspected implementations; they do not execute a project's backend. Source links use inspected revisions. See [Workflow evidence](docs/workflow-evidence.md) for attribution boundaries and [Preview validation](docs/preview-validation.md) for automated and browser checks.

The Query Analyzer live-demo action is omitted while its deployed search backend is unavailable. Course verification URLs are unavailable, so no certificate-verification actions are shown. The previous résumé download is removed pending a revised, source-checked résumé. These choices are explained in the verification record.

Update the centralized data and evidence record together when changing claims, project scope, attribution, or PR status. Keep actual screenshots associated with the application and state they depict.

## License

[MIT](LICENSE).
