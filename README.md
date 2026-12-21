# Kamran Khan — Portfolio V2

A personal portfolio for selected software projects, team research, open-source contributions, and internship or collaboration opportunities. Projects use genuine application screenshots, source links, and bounded contribution descriptions.

**Current frontend:** an Apple Liquid Glass-inspired portfolio with a light neutral palette and 3D treatment across the portfolio's features. The owner approved publication on 13 December 2026 after reviewing the working desktop and mobile previews. [Release verification](docs/release-liquid-glass.md) records the release scope and checks. The latest addition is described in [Homepage work network](docs/home-network-preview.md), with existing motion in [Site-wide 3D preview](docs/sitewide-3d-preview.md) and the broader redesign in [Liquid Glass preview](docs/liquid-glass-preview.md); [the earlier release record](docs/preview-validation.md) preserves historical results.

## Architecture

The **React 18 + Vite** application uses TypeScript for the React UI and sound engine, and JavaScript for scene rendering, data and utilities. It uses **React Router** for **11 main pages and ten project detail pages**, each with its own URL. React renders the pages. A post-build script generates separate HTML entry files with route-specific metadata for static hosting. Shared components remain in `src/components`, route pages live in `src/pages`, and styling lives in `src/index.css` and `src/styles`. Tailwind/PostCSS remain configured. Framer Motion, Lenis, and a deferred Three.js scene support the interface.

| Route | Content |
| --- | --- |
| `/` | Introduction, a connected 3D work-area map, selected work, and links into the portfolio. |
| `/projects` | Ten projects, topic filters, contribution summaries, and truthful screenshot/source availability. |
| `/research` | Academic research prototype, interests, and scope limits. |
| `/experience` | Education, selected engineering work, skills, and coursework. |
| `/open-source` | Selected pull requests with individually checked status. |
| `/about` | Background, interests, and related pages. |
| `/skills` | Five technology groups with 15 selectable project-evidence mappings. |
| `/learning` | Recorded coursework and verification limits. |
| `/contact` | Editable email drafts, templates, and project-specific context. |
| `/apply` | Opportunity context and the shared email-draft workflow. |
| `/resume` | Current résumé, a one-page PDF download, and browser print/save PDF. |
| `/projects/:projectId` | Ten detail pages: `agentiq`, `repopilot`, `intelligentquery`, `apiforge`, `amanatvote`, `rul-lstm`, `autobugfix`, `docspace`, `openresearch`, and `aether`. |

The site includes:

- The Indus scene runs on the homepage. Select the moon to change the light or tap the river to trigger a dolphin jump. About shows the portrait. Each other page has a space illustration. Use the motion control to pause animations. The river has a still fallback for reduced motion or unavailable WebGL.
- Sound starts off. Select the speaker or tap the river to enable it. The river has separate sounds for ripples, jumps and landings. The other pages play quiet chords and chimes based on the current illustration. A deliberate mute stays in effect across navigation, including river taps. Refreshing starts a silent session. Web Audio generates the sounds locally and pauses when the tab is hidden.
- A homepage network with a central glass cube, five linked work areas, rotating faceted satellites and repeating light signals. Its labels remain stationary and keyboard accessible. CSS and SVG reuse the site's motion control without adding another WebGL renderer.
- Three featured project detail pages with case studies and four-step implementation walkthroughs, plus seven additional projects with contribution and scope evidence.
- Individually checked pull-request examples, separating merged and open work.
- A concise biography, interactive skill evidence, and a course record. Technology choices link to project detail pages and remain selected when navigating back.
- Four contact templates plus project-specific Collaboration drafts, inline validation, protected personalized text, and a clipboard alternative to opening an email app. Draft text and its applied-template baseline survive navigation through an in-memory provider; a full reload resets them. Visitor text is not saved to browser storage or a server.

This is a static frontend. Contact and Apply prepare an email draft for the visitor to review and send in an email app; they do not send email through a server. The redesign adds no backend, authentication, database or visitor-text storage. The existing GitHub Pages workflow and domain configuration are unchanged.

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

The production output is written to `dist/`. `npm run build` runs Vite and then `scripts/build-route-pages.mjs`, producing **21 route entry HTML files**, a separate **`404.html`**, and a route-derived **`sitemap.xml`**. The entries share the application bundle; they are not server-rendered page content. The Vite configuration uses `base: '/'`, so asset paths assume hosting at the domain root.

## Checks

| Command                 | Purpose                                                              |
| ----------------------- | -------------------------------------------------------------------- |
| `npm run lint`          | Run ESLint for JavaScript and Oxlint for TypeScript and React Hooks. Warnings fail the check. |
| `npm run typecheck`     | Check the TypeScript and TSX code in strict mode without emitting files. JavaScript modules are imported with `allowJs`. |
| `npm test`              | Run Node tests for contact behavior, project requests, shared-scene lifecycle, and route generation. |
| `npm run check:content` | Run the portfolio content and asset check.                           |
| `npm run build`         | Create the production bundle, static route entries, sitemap, and 404 entry. |
| `npm run check`         | Run lint, type checking, tests, content checks, and the build in sequence. |

## Content and assets

| Location                                                          | Responsibility                                                                                      |
| ----------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| `src/App.tsx`, `src/pages/`                                       | React Router page composition, navigation, and smooth-scroll lifecycle.                            |
| `src/data/routes.js`, `src/components/RouteEffects.tsx`            | Route metadata, legacy-link handling, and navigation focus/scroll behavior.                         |
| `scripts/build-route-pages.mjs`                                  | Static HTML entry generation, sitemap, and 404 metadata.                                            |
| `src/data/portfolio.js`                                           | Project descriptions, contribution attribution, PR status, course entries, and evidence URLs.       |
| `src/data/experiences.js`, `src/components/ProjectExperience.tsx` | Source-backed workflow steps, case-study decisions, skill evidence, and accessible step navigation. |
| `src/components/Hero.tsx`, `AmbientGlass.tsx`, `indus.js` | River interactions, adaptive rendering, portrait and motion controls. |
| `src/components/SoundToggle.tsx`, `src/lib/sceneSound.ts` | Site-wide mute, water sounds and route-specific ambience. |
| `src/components/FeatureScene.tsx`, `src/hooks/useFeatureDepth.js`  | Eight contextual CSS 3D sculptures and delegated card-depth interaction.                            |
| `src/components/ContinuousFlow.tsx`, `src/data/featureFlows.js` | Looping explanatory workflow diagrams with stages taken from existing project and page content. |
| `src/components/HomeNetwork.tsx`, `src/styles/home-network.css` | The homepage's navigable CSS 3D work network and its visibility, pause, and responsive behavior. |
| `src/components/Contact.tsx`, `src/lib/contact.js`                | Contact interaction, editable templates, validation, and email/clipboard formatting.                |
| `src/context/ContactDraftContext.tsx`                            | In-memory draft, exact baseline, template/project context, and pending replacement state across routes. |
| `src/index.css`, `src/styles/`                                    | Shared layout, Liquid Glass presentation, page styles, responsive behavior, and motion preferences. |
| `public/projects/`                                                | Actual application screenshots; provenance is recorded in the verification documentation.           |
| `public/Kamran-Khan-Resume.pdf`                                    | Revised one-page résumé generated from trusted current records.                                     |
| `docs/verification-featured.json`, `docs/verification-more.json`  | Dated source, attribution, live-check, and screenshot records.                                      |

The evidence snapshot is dated **13 December 2026**. Live checks cover the specific observations recorded in [Content verification](docs/content-verification.md); they do not establish complete end-to-end functionality.

The walkthroughs explain the inspected implementations; they do not execute a project's backend. Source links use inspected revisions. See [Workflow evidence](docs/workflow-evidence.md) for attribution boundaries and [Liquid Glass preview](docs/liquid-glass-preview.md) for this preview's checks.

The Query Analyzer live-demo action remains omitted while its deployed search backend is unavailable. Course verification URLs are unavailable, so no certificate-verification actions are shown. A revised [one-page résumé PDF](public/Kamran-Khan-Resume.pdf) is now available; the previous unverified PDF has not been restored. These choices are explained in the verification record.

Update the centralized data and evidence record together when changing claims, project scope, attribution, or PR status. Keep actual screenshots associated with the application and state they depict.

## License

[MIT](LICENSE).

## Expanded project collection

Five additional public repositories are represented using source-based implementation overviews, not invented screenshots or unverified demos. See [Additional project evidence](docs/additional-project-evidence.md) for pinned source, attribution and limits. Existing featured projects and routes remain unchanged.
