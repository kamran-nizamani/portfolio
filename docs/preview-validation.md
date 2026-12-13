# Portfolio V2 — historical preview validation

Review date: **13 December 2026**. Baseline commit: `e053071a7f8a8fc872c346f640f5da80f37e683a`.

This record describes the local preview review completed before publication. No GitHub write, commit, push, merge, or deployment was performed during that preview phase. The owner approved publication on 13 December 2026 after reviewing the separate-page version.

## Superseded by the current Liquid Glass preview

The later brief requests an Apple Liquid Glass-inspired light neutral frontend. Following the owner's latest project-removal instruction, the current local preview has **11 main pages and five project detail pages**, producing **16 static route entries**, plus sitemap and 404 output. It retains the original routes and adds `/research`, `/experience`, `/apply`, and `/resume`. The collection contains three featured and two additional projects; the removed private project is excluded.

ESLint is now the first step of `npm run check`. A revised one-page `public/Kamran-Khan-Resume.pdf` generated from trusted current records replaces the earlier withheld-download decision. The 24-test results below belong to the published baseline; later 25/26-test and 17-route results are historical preview snapshots, not verification of the latest project removal.

These are current scope changes, not a rerun of the results below. The later preview QA belongs in [liquid-glass-preview.md](liquid-glass-preview.md). The owner separately approved the current Liquid Glass frontend for verification and publication on 13 December 2026; [Release verification](release-liquid-glass.md) records its scope and current checks.

## Published baseline route architecture

At the earlier release, React 18 and Vite remained the application foundation. React Router provided seven main pages: `/`, `/projects`, `/open-source`, `/about`, `/skills`, `/learning`, and `/contact`. Five project detail pages used `/projects/agentiq`, `/projects/repopilot`, `/projects/intelligentquery`, `/projects/apiforge`, and `/projects/amanatvote`.

At that release, the post-build step wrote **12 route entry HTML files**, a separate **`404.html`**, and a **`sitemap.xml`** derived from the route manifest. Each entry had its own title, description, canonical URL, and social metadata while sharing the React bundle. These were static entry documents for client-rendered pages, not server-rendered project content.

The contact provider is mounted above the routes. It retains visitor fields, the exact subject/message baseline, active template/project, pending replacement choice, and last handled request token during navigation. This state exists only in React memory; a reload resets it. Visitor text is not serialized to browser storage or sent to a server.

## Historical automated checks

- `npm run typecheck`: passed with the existing TypeScript project configuration and `allowJs`. JavaScript-wide type checking is not enabled (`checkJs` is off).
- `npm test`: **24 passed, 0 failed**. Eight original contact tests cover validation, encoded email drafts, header boundaries, template preservation, and copy formatting. Ten project-contact tests cover canonical project context, unknown IDs, personalized draft protection, identity preservation, repeated requests, and numeric/string router request keys. Three scene tests exercise the actual animation lifecycle with renderer and DOM boundary doubles. Three route tests cover the manifest, static entry metadata/assets/sitemap, repeatable generation, and clear failures for invalid templates.
- `npm run check:content`: passed. At that stage, checks covered three featured projects, two additional projects, four individually verified PR records, four course entries, required project fields, local screenshot signatures, and the requested project scope. The extended gate checked all three workflows, 15 skill mappings, project references, and exact reviewed source URLs. Four in-memory negative probes rejected missing step output, a cross-project source URL, an invented pinned path, and a missing skill mapping.
- `npm run build`: passed with Vite 8.4.2 and the route-entry generation step.
- `npm audit --json`, rerun after adding React Router and removing the unused Iconify dependency: **0 total vulnerabilities** across the 158 dependencies reported by npm.
- `git diff --check`: passed.

That package update preserved React 18 and shared components while adding React Router for page navigation. Vite and its React plugin were updated; compatible transitive fixes were captured in the lockfile. The workflow update used Node 24 and the combined check command. It had not been run on GitHub during that preview phase; publication happened under the later release approval.

After preview approval, release cleanup removed ten unused legacy components, hooks, and types, the unused portrait depth map, and the unverified résumé PDF from public assets. Their previous versions remain in git history. The local responsive harness, dependencies, and generated build output are ignored. A clean `npm ci` followed by the full `npm run check` gate passed after this cleanup. The five project repositories, 26 pinned source-file links, five contribution commits, four displayed demo destinations, five screenshot hashes/dimensions, and four PR statuses were checked again before publication; no content correction was needed.

## Historical browser observations: separate URL pages

The following interactions were verified in the local desktop Chromium preview after the route conversion:

- `/projects` opened `/projects/repopilot` as a separate project detail page. Reloading the detail URL directly rendered the expected page.
- Browser Back and Forward navigated between the project collection and detail page.
- Skill-evidence actions opened the corresponding project detail routes. The selected technology remained selected when returning to Skills.
- A contact draft survived navigation to About and back to Contact.
- Repeating Discuss this project preserved an edited draft and offered Apply project draft / Keep my draft instead of silently replacing its text.
- Using `#page-top` on project-context contact did not replay the draft request or reopen the replacement choice.
- All seven main routes rendered a distinct title and one H1. No horizontal document overflow or broken rendered project images were observed in the inspected desktop pages.
- The old `/#more-projects` URL redirected to `/projects#more-projects`, rendered Projects, and placed the target below the fixed header. The redirect runs after the router's navigation listener is installed.
- An unknown route rendered the missing-page view with `noindex, follow`. The observed application console contained no application-origin errors; extension metadata errors were excluded.

### Responsive routing checks

The then-current pages were exercised in responsive iframes within desktop Chromium, not real-device emulation. The Projects page had equal document client and scroll widths at each tested size; the 15 px difference from iframe width is the desktop scrollbar gutter.

| Iframe width | Document client width | Document scroll width |
| --- | --- | --- |
| 320 px | 305 px | 305 px |
| 390 px | 375 px | 375 px |
| 768 px | 753 px | 753 px |

- The mobile menu navigated Home → Projects and closed automatically.
- AgentIQ opened at `/projects/agentiq` with standalone detail sections and no details accordion.
- The Check coverage tab rendered the expected source explanation.
- The mobile menu navigated AgentIQ → Contact and closed automatically. Contact had no horizontal overflow at 375 px document width.

### Published baseline screenshots

- Portfolio-V2-Pages-Home.jpg
- Portfolio-V2-Pages-Projects.jpg
- Portfolio-V2-Pages-Skills.jpg
- Portfolio-V2-Pages-Project-Detail.jpg
- Portfolio-V2-Pages-Mobile.jpg
- Portfolio-V2-Pages-Mobile-Menu.jpg

## Earlier browser observations: component and layout checks

These observations were recorded before the separate-page conversion. They remain evidence for the tested component states, not a substitute for route-specific checks.

The running local Vite application was inspected in Chromium:

- Desktop screenshot: **1348 × 926**.
- Responsive iframe viewports: **320 px, 390 px, and 768 px**. These exercise the actual application at those widths; they are not physical-device or mobile-browser certification.
- No horizontal document overflow in the observed widths.
- All six rendered images (portrait and five project screenshots) loaded successfully.
- One page-level H1; no unresolved internal anchor targets; image alternatives present.
- Native screenshot dialog opens in React StrictMode, closes with Escape, and returns focus to its trigger.
- Mobile navigation closes after selecting a section and with Escape.
- Empty contact submission shows specific errors and focuses the first field.
- Templates populate editable content and protect a personalized draft from replacement. Choosing “Keep my draft” preserves the edited message and identity fields.
- Copying produces the intended recipient, subject, message, and reply identity. No email was sent. OS email-client opening/delivery is not an end-to-end tested service.
- The background pause control removes the canvas; re-enabling it restores a single canvas.
- Application console warnings found during inspection were corrected. Browser-extension metadata errors are outside the application.

Screenshots were captured from the actual local app, including complete desktop and mobile page views. The responsive inspection harness is local-only and excluded from git and the production build.

## Earlier workflow interaction review

The earlier workflow additions preserved the existing navy/cyan components and used the existing runtime dependencies. The later page conversion adds React Router. The reference portfolio was used to understand interaction patterns; its terminal, skills graph, physics layout, and visual design were not copied.

- At that stage, each featured project had an expandable case study with four selectable implementation steps, input/output explanations, source links, decisions, contribution, and limitations. These now appear on the corresponding detail pages. The portfolio does not execute the described backend operations.
- Workflow tabs support left/right arrows, Home, End, wrapped selection, roving tab stops, and a single visible panel. These behaviors were exercised in the running browser.
- Selecting TypeScript displayed three matching project examples and project badges. FastAPI showed the AmanatVote prototype and its limited personal contribution. Python distinguished Query's separate local CLI from its web application.
- The skill panel's View project action opened the matching case study or contribution panel, scrolled to the project, and focused its heading. Clearing the project-level selection restored focus to the section heading.
- Discuss this project prepared a Collaboration draft with the canonical project name and repository. An edited message was preserved while Apply project draft / Keep my draft was offered. Both choices were exercised, including an identity-field edit made while the choice was pending. Repeated requests for the same project still worked.
- The project-specific Copy message action copied the intended repository context and kept the draft. No email was sent.
- The screenshot dialog now exempts nested scrolling from Lenis. A wheel scroll moved the dialog from 0 to 94 px while the page behind it stayed at the same position. Escape returned focus to the screenshot trigger.
- Expanded workflows and skill evidence were inspected in 320, 390, and 768 px iframe boxes. Their usable content widths can be 15 px smaller because desktop Chromium reserves a scrollbar gutter. No horizontal document overflow was observed. These are responsive layout checks, not physical-device certification.
- Query's unavailable-backend notice remains visible in its case study, retrieval step, and relevant skill evidence. Its demo action remains absent.
- The final DOM had one H1, no missing internal anchor target, and no unloaded rendered image. No application-origin warning or error was observed in the inspected console output; browser-extension metadata errors remain outside the application.

### Earlier workflow screenshots

These captures document the pre-routing workflow states, not the subsequent separate-page or Liquid Glass layouts.

| File                              | Pixels      | State shown                                                          |
| --------------------------------- | ----------- | -------------------------------------------------------------------- |
| Portfolio-V2-Workflow-Desktop.jpg | 1348 × 926  | RepoPilot case study, Propose step selected                          |
| Portfolio-V2-Workflow-Mobile.jpg  | 390 × 844   | Same workflow in the responsive mobile preview                       |
| Portfolio-V2-Skill-Evidence.jpg   | 1348 × 1283 | TypeScript selection with three implementation/contribution examples |
| Portfolio-V2-Project-Contact.jpg  | 1200 × 958  | RepoPilot draft with successful copy feedback                        |

The small new reveal transitions respect the existing reduced-motion CSS. OS motion preferences were not changed during this browser review. See [workflow-evidence.md](workflow-evidence.md) for the exact additional sources and attribution limits.

## Motion and performance scope

The portrait scene is loaded separately from the initial application bundle. It uses capped pixel density and render cadence, reduced geometry, visibility and intersection gates, and explicit listener/observer/RAF/resource cleanup. Reduced-motion behavior is covered by source review and deterministic lifecycle tests; the OS preference was not changed during browser inspection. Lenis cancels its RAF on cleanup and is disabled for reduced motion and coarse pointers.

No Lighthouse score, field Core Web Vitals, conversion result, or numerical performance improvement is claimed.

## Content decisions and later status

- Certificate verification URLs are unavailable; actions are hidden and the count is derived from four existing learning records.
- The old unverified résumé remains retired in git history. The later Liquid Glass preview supplies a revised one-page PDF generated from trusted current records, superseding the earlier withheld-download decision.
- The latest explicit owner instruction excludes SCAR OS from the portfolio and supersedes its interim inclusion.
- APIForge remains a team project with no unsupported personal implementation claim; exact contribution scope needs confirmation.
- Quishing Detection remains omitted pending the intended repository and personal contribution details.
- The selected Query Analyzer's search backend was unavailable, so its demo action is omitted. Its real compiler screenshot and team contribution remain visible.

See [content-verification.md](content-verification.md) for pinned repository evidence, PR status, and exact live-check limits.
