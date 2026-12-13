# Liquid Glass frontend preview

Date: 13 December 2026 (Asia/Karachi).

Update: the later request to apply 3D to every feature is implemented in
[Site-wide 3D preview](sitewide-3d-preview.md). That record supersedes the
portrait-only 3D description below. The latest project-removal instruction sets
the current collection at five projects and 16 route entries. The 25-test and
17-route QA results below describe the earlier preview, before that removal.

This records the local preview on `preview/premium-frontend`, based on
`c4f726d2360a95a17803b2261e817c52d3f1cecc`. It supersedes the intermediate dark
browsing-polish preview. No commit, push or deployment took place during the
preview phase. The owner subsequently approved verification and publication on
13 December 2026; see [Release verification](release-liquid-glass.md).

## Scope and architecture

The inspected application is a React 18/Vite frontend with React Router, shared
components, central portfolio data, Lenis, Framer Motion and a deferred Three.js
scene. It has no portfolio server, authentication, database or contact API.

The redesign retains the current application and its draft provider, routes,
project exploration, source-backed skill evidence, screenshot dialogs and
submission mechanism. It adds Research, Experience, Apply and Resume pages within
the existing router. Static route generation still uses the existing build script.
Deployment configuration, domain configuration, environment-variable contracts,
and runtime dependencies were not changed by this redesign. ESLint was added as
development tooling.

The current route set is 11 main pages and five project detail pages: 16 generated
entry pages, plus the existing 404 entry and generated sitemap. These are static
entry documents sharing the React application, not server-rendered page bodies.

## Visual and interaction changes

- White, silver and soft grey surfaces, dark editorial typography, thin translucent
  borders, restrained shadows and frosted glass panels.
- A floating responsive navigation bar with Home, About, Projects, Research,
  Open Source, Experience, Contact and Resume. Skills, Learning and Apply remain
  reachable through existing routes and secondary navigation.
- The original portrait, current availability wording, the requested professional
  identity, project/contact actions and a real resume download.
- Three featured projects and two additional projects, topic filters, separate
  project pages, original application screenshots, clear individual contribution
  statements, and relevant implementation walkthroughs.
- The existing four editable contact templates, complete field validation,
  preserved drafts, replacement protection and a working copy-message action.
  Contact and Apply explicitly prepare an email draft; no email sending or
  application storage is represented as a completed submission.
- Research and experience use existing education, verified project work and
  academic interests. No employer history, publication, certificate URL or
  performance statistic was added.

The user's follow-up requested a custom 3D animation chosen to suit the design.
The hero uses a calm glass sculpture around the portrait, with reduced-motion,
pause, visibility and cleanup behavior retained. Its checks are recorded below.

## Content decisions

Featured projects remain AgentIQ, RepoPilot and Intelligent Query Analyzer &
Search System. Additional projects are APIForge and AmanatVote. The latest
explicit owner instruction excludes SCAR OS; the earlier inclusion decision is
superseded. Current project evidence is recorded in `content-verification.md`.

The four selected upstream PRs were individually checked on 13 December 2026:
Docling Parse #519 and #453, and Transformers #46573 are merged; Google MCP
Toolbox #3673 remains open. The UI separates these states and does not imply that
four selected examples are a complete contribution history.

The Query Analyzer live-demo action remains omitted because its deployed search
backend could not be verified as available. Four existing coursework records
remain; unavailable credential-verification URLs are not exposed as working links.
LinkedIn uses the URL configured in the owner's current GitHub profile README.

`public/Kamran-Khan-Resume.pdf` is a newly generated one-page A4 PDF containing
current profile information, education, skill groups, the three featured projects
and three merged PRs. It includes no employment history,
publication, unsupported certificate or invented metric. Its selectable text,
page bounds and ten URL annotations were checked. The browser download action
was exercised successfully. The older unverified CV was not restored.

## Historical verification before project removal

The light redesign passed the following checks before the custom scene was
added and before the latest project removal. The earlier scene follow-up below
records its subsequent gate. Neither snapshot validates the removal changes.

| Check | Observed result |
| --- | --- |
| ESLint | Passed with zero warnings allowed. |
| Existing TypeScript configuration | Passed; `allowJs` is enabled and JavaScript-wide `checkJs` remains off. |
| Node tests | 25 passed: eight contact, eleven project-contact, three scene lifecycle and three route tests. |
| Content gate | Then-current collection of three featured and three additional projects, four PRs, four coursework records, three workflows, 15 skill mappings, real screenshot assets and PDF download present. |
| Production build | Passed; 417 transformed modules, 17 route entries, 404 entry and sitemap generated. |
| Dependency audit | `npm audit --json` reported zero vulnerabilities, including development dependencies. |
| Whitespace/error check | `git diff --check` passed. |

Browser checks in Chromium covered the then-current 17 routes and the 404 page. Each rendered
one H1, correct page metadata and no loaded broken images or horizontal overflow
at the desktop viewport. Route focus, main navigation, mobile menu close-on-link,
project filters and the resume download were exercised.

Responsive checks used a local iframe harness at 320, 390, 768 and 1024 pixel
frame widths, plus the 1348 pixel desktop viewport. Depending on scrollbar state,
the inner content viewport is narrower than the frame. No horizontal overflow
was observed in the checked home/project layouts. These are browser responsive
checks, not physical-device or cross-browser certification.

Interaction checks included:

- Empty contact submission identifies all four fields and focuses the first error.
- All four templates produce distinct editable subjects/messages and keep entered
  identity fields. No message was sent during testing.
- Copy message reports a copy action; pasting the clipboard back into the test
  field confirmed the email, subject and text were actually copied. Input stayed
  intact after copying.
- The mobile screenshot dialog fits the viewport; Escape closes it and returns
  focus to the triggering preview control.
- Python skill selection displays real project evidence; Clear selection restores
  focus to the technology control.
- ArrowRight and End move and select the implementation walkthrough tabs.
- The animation pause control removed the scene canvas; enabling it restored it.

The visual pass corrected inherited dark backgrounds in the mobile menu,
Open Source, skill evidence and walkthrough headings, and pale text in selected
skill evidence. This is a scoped accessibility improvement, not a claim of a
complete WCAG audit or a measured Lighthouse performance score.

## Earlier custom 3D follow-up (superseded)

At this earlier stage, the portrait had a rounded silver ribbon at the lower-left, a sage glass
loop at the upper-right and a pearl beside the jacket. A fixed camera, slow
rotation and small floating movements leave the central face area clear. The
canvas sits above the portrait and below its caption and pause control.

The scene reuses Three.js and creates a 256 × 128 studio-reflection texture in
code. It uses three meshes, soft lights, clearcoat and restrained alpha blending.
There are no remote texture downloads, particles, shadows, transmission render
passes, postprocessing or added runtime dependencies. Curved edges are
antialiased; compact views retain a DPR cap of 1 and 20 render frames per second,
while desktop uses a DPR cap of 1.5 and 30 render frames per second.

Actual desktop and mobile previews showed the sculpture inside the portrait
boundary, clear of the face, without horizontal overflow or application console
errors in the checked view. The mobile pause action removed the canvas and
enabling animation restored it. The three existing deterministic scene tests
continue to check reduced-motion gating, offscreen/background/context handling,
and disposal of frames, listeners, observers and GPU resources. The new local
environment texture is included in disposal.

After the final antialiasing change, `npm run check` passed in full: ESLint,
the existing type check, all 25 tests, content/asset validation and production
build. The build still transformed 417 modules and generated 17 route entries,
the 404 entry and sitemap. The deferred scene chunk is 480.00 kB before gzip
(120.02 kB gzipped); it remains separate from the initial application bundle.
`git diff --check` also passed. This is a bundle-size observation rather than
a measured device-performance result.

## Review items and available assets

The separate Dribbble/reference image was not attached in this conversation;
the implemented direction follows the user's detailed Liquid Glass brief.
Accessible credential verification URLs can be added later when supplied.
The generated resume should be reviewed by the owner
before publication. These asset limitations do not prevent the local preview
from working.

Screenshots are actual captures of the running local application. The local
responsive harness is ignored by Git and is not part of the production build.

## Main files changed

Presentation lives in `src/styles/liquid-glass.css`,
`src/styles/home-premium.css`, `src/styles/profile-pages.css`, and the existing
Hero, Navbar, Footer, Projects, ProjectDetail and shared page components.
New route components are `Research.jsx`, `Experience.jsx`, `Apply.jsx` and
`Resume.jsx`. Route metadata and central project data are updated in place.
Contact changes add the verified LinkedIn destination while retaining the
original project-draft and clipboard behavior.

Tooling changes are `eslint.config.js`, the package scripts and lockfile, content
checks for genuine project assets and the real PDF, and focused route/
project-contact checks. The original backend/deployment boundary is preserved.
