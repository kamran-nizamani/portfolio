# Site-wide 3D frontend preview

Date: 13 December 2026 (Asia/Karachi).

The user clarified that 3D should apply to every portfolio feature, not only
the profile picture. This follow-up extends the existing Liquid Glass preview
without changing project claims, contact submission logic, APIs, authentication,
data storage, dependencies or deployment configuration. Work remains local on
`preview/premium-frontend`; no commits, pushes or deployments were made.

**Current project scope:** the owner's latest instruction removes the private
project. The portfolio now includes three featured and two additional projects,
with 11 main pages and five project detail pages: 16 route entries. Earlier
inclusion instructions are superseded. The verification snapshots below predate
this removal and do not establish its validation.

### Latest removal verification

The excluded project was removed from central project data, topic filters,
workflow mappings and project-specific CSS. Its detail route now renders the
generic project-not-found view with `noindex, follow` metadata, and its old
project ID cannot generate a contact draft. The résumé PDF already omitted it.

After removal, `npm run check` passed: lint, the existing type check, all 26
tests, the content gate and production build. The new build contains 16 route
entries; a scan of its HTML, JavaScript, CSS, asset paths and sitemap found no
excluded project name or route. The content gate now rejects its reintroduction
into browser-facing source. Browser review confirmed the five remaining cards,
updated filters (all 5, AI/search 3, developer tools 2, research prototypes 1),
no removed-project links, and the generic not-found behavior for the old URL.
The retained project designs and animation behavior were not changed.

## What changed

### Continuous workflow motion

The latest reference asks for an explanatory diagram that keeps playing without
hover: stages highlight in sequence and a light travels along their connections.
The supplied WebP contains one frame, so its layout and the user's description
guide the new motion; its original timing was not available to inspect.

`ContinuousFlow` adds a repeating CSS/SVG illustration to project cards, case
studies and the main feature pages. Featured projects reuse the labels from the
existing source-backed walkthroughs. Additional project diagrams use only the
already reviewed implementation summaries. About, Skills, Learning, Research,
Experience and Resume diagrams describe their content; Contact and Apply end
at **Open email draft**. Open Source diagrams do not animate a pending PR into a
merged state. Each diagram is identified as an illustration, not a running
project backend or a successful submission.

The three-dimensional feature sculptures also have continuous internal motion:
layered projects, orbital research rings, contribution branches, skill cubes,
experience steps, a folding envelope, a profile prism and stacked resume sheets.
The existing light Liquid Glass palette and genuine project screenshots remain.
The illustrative motion does not select workflow tabs, change draft text or
replace any existing interaction.

Each workflow repeats over eight seconds using CSS keyframes on SVG connections
and glass nodes. A shared inherited play state pauses every animated target.
There are no extra WebGL renderers, per-frame React updates, timers or new
dependencies for these diagrams. Their accessible ordered sequence is static;
it does not announce every highlight as a live update.

### Shared scene and interaction

One deferred Three.js renderer is mounted outside the route-switching content.
It supplies peripheral silver, sage and pearl forms behind every page. The
portrait's separate renderer was removed. The central reading area is protected
by placement, low opacity and a fading mask.

A keyboard-accessible pause/resume control lives in the navigation bar. Its
state persists through client-side route changes. Pausing freezes the existing
renderer, pauses feature-sculpture animation and disables pointer-driven card
tilt. The control is rendered into a navbar slot so it cannot cover content or
form buttons. On narrow mobile screens Resume remains available in the menu
and through the hero's download action.

| Feature | 3D treatment |
| --- | --- |
| Projects and project details | Layered glass panels; restrained pointer-responsive project surfaces and preview depth. |
| Research | Orbital glass geometry, dimensional research panels and matching Home treatment. |
| Open Source | A dimensional fork/branch sculpture and contribution-row depth. |
| Skills and Learning | Glass cubes, selectable technology surfaces, source-evidence panels and coursework depth. |
| Experience | Stepped glass layers, education/engineering panels and reused interactive skills. |
| About | Glass prism and sphere, with depth on the profile/context notes. |
| Contact and Apply | Glass envelope and layered focus/shadow treatment; forms stay untransformed while typing. |
| Resume | Layered paper/glass sculpture and a stable document surface. |

Home includes separate Projects, Open Source and Research sculptures, plus
depth on its linked feature surfaces. The 404 page keeps its simple recovery
content. All sculptures are decorative, excluded from the accessibility tree,
and cannot intercept pointer events. They contain no fabricated project
screenshots, statistics, contributions or achievements.

## Performance and motion behavior

- One WebGL canvas is shared across the page; feature-specific sculptures use
  CSS perspective, rotations and translated layers rather than extra renderers.
- The background retains a DPR cap of 1 on compact screens and 1.25 on desktop,
  with render caps of 20 and 24 frames per second respectively. Antialiasing is
  enabled. These are configured limits, not device benchmark results.
- Feature sculptures animate only while sufficiently visible and the document
  is active. Coarse pointers use gentler movement. Reduced motion leaves static
  decorative shapes and prevents WebGL loading and card tilt.
- Card depth uses one delegated pointer listener and schedules work only after
  pointer movement. Large reading surfaces use smaller rotations. Contact and
  resume surfaces are excluded from tilt.
- Frames, observers, listeners, geometry, materials and the generated reflection
  texture are cleaned up. CSS sculptures and depth effects are removed in print.

## Historical verification before project removal

`npm run check` passed with ESLint, the existing TypeScript configuration, all
26 Node tests, content/asset validation and the production build. The additional
scene test covers manual pause through visibility, intersection, reduced-motion
and context-restoration events while keeping the renderer alive. At that stage,
content totals were three featured projects, three additional projects, four selected PRs,
four coursework records, three workflows and 15 skill mappings.

That build generated 17 route entries, the 404 entry and sitemap. Runtime
dependencies and the existing deployment settings are unchanged.

Actual Chromium preview checks covered the then-current 17 routes: each rendered one H1,
one shared canvas, the expected contextual sculpture and no horizontal overflow
at the desktop viewport. Card depth was checked on a project surface: pointer
movement produced bounded rotation and a 3D transform. Pausing then navigating
to Research preserved the paused state and paused the visible CSS sculpture;
resuming restored animation.

Mobile-menu navigation was exercised through Projects, Research, Open Source,
Skills, Experience, Contact and Resume at a 390 px frame width. The menu closed
after selection, the motion control remained in the navbar, and the sculptures
did not overlap H1 headings. Responsive checks at 320, 768 and 1024 px frame
widths found no horizontal overflow or displaced navbar controls. Inner content
width depends on the browser's scrollbar; these are responsive browser checks,
not physical-device certification.

Typing in Contact left the panel's transform at `none`. Existing contact and
project-draft tests passed. No email was sent. Existing screenshot-dialog and
workflow interaction code was not changed in this update.

### Continuous-motion follow-up checks

Before the latest project removal, the full check passed again after the
continuous-flow implementation: 26 tests, lint, existing type checking, content
validation and production build. All 17 then-current
routes rendered the expected diagram, one H1, working motion controls, and no
broken loaded images in the desktop browser preview. In that snapshot, the homepage
contained three project diagrams and a contribution-process diagram; Projects
contained its page guide plus six project diagrams. Every other main page and
project detail had its contextual diagram. The current collection has five
project diagrams following the removal.

Actual browser observations verified that pausing froze the computed transforms,
node colors and connection offsets across separate samples. All nine sampled
Research motion targets reported paused; resuming restored running state and
changed the rendered appearance. Scrolling the diagram out of view paused it.
The existing manual workflow tabs remain independent of the animation.

Narrow-screen checks in that earlier snapshot covered all seven Projects diagrams and Contact, Apply,
Resume, Skills and Research. Node boxes stayed inside their diagram and did
not overlap. A rotating Research wrapper initially extended the document a few
pixels horizontally; page-level horizontal clipping now contains the decorative
geometry. Responsive verification includes 320, 390, 768 and 1024 px frames.

Preview navigation exposed competing native/Lenis scrolling. Lenis teardown now
runs in the layout lifecycle on navigation keys, before route/anchor positioning;
native scroll easing is disabled while Lenis is active. A route navigation and
the Back to top action were checked at scroll position zero after the fix.

The continuous-motion follow-up modified `src/App.jsx`, `src/main.jsx`,
`src/components/FeatureScene.jsx`, `src/styles/feature-scenes.css`,
`src/components/Projects.jsx`, `src/components/ProjectExperience.jsx`,
`src/components/HomeContributions.jsx`, `src/styles/home-contributions.css`,
`src/pages/Home.jsx`, `src/pages/PageFrame.jsx` and `src/pages/ProjectDetail.jsx`.
It added `src/components/ContinuousFlow.jsx`, `src/styles/continuous-flow.css`,
`src/data/featureFlows.js` and `src/styles/flow-layout.css`. README and this report
record the behavior and checks. Existing content URLs, API contracts, contact
handlers and deployment configuration are unchanged by this follow-up.

## Main implementation files

- `src/components/AmbientGlass.jsx`, `src/components/hero3d.js`,
  `src/components/Hero.jsx`: shared scene and portrait migration.
- `src/components/FeatureScene.jsx`, `src/styles/feature-scenes.css`: eight
  decorative, visibility-aware glass sculptures.
- `src/components/ContinuousFlow.jsx`, `src/styles/continuous-flow.css`,
  `src/data/featureFlows.js`: continuously looping illustrations and existing
  project/page content mappings.
- `src/hooks/useFeatureDepth.js`, `src/styles/feature-depth.css`: bounded card
  interaction, responsive placement, shared surfaces and print behavior.
- `src/App.jsx`, `src/components/Navbar.jsx`, `src/main.jsx`: mounting, navbar
  control placement and style integration.
- Existing page/component files: contextual heading visuals and depth markers;
  existing content and handlers remain in place.
- `tests/hero-lifecycle.test.js`: the shared pause regression case.

The working browser preview and screenshots were the review artifacts. The
owner subsequently approved verification and publication on 13 December 2026;
see [Release verification](release-liquid-glass.md).
