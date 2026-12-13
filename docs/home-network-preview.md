# Homepage work network preview

Date: 13 December 2026 (Asia/Karachi).

## Scope

The owner supplied a second animation reference: a central faceted shape with
five connected satellites and labeled work areas. This addition adapts that
concept to the existing light Liquid Glass palette and uses the portfolio's
actual destinations. Reference counters are not reproduced as portfolio data.

The network belongs immediately after the existing hero and before selected
projects. The hero's portrait, introduction and actions remain available. A
new **Explore my work areas** link targets `/#work-network`.

| Work area | Existing destination |
| --- | --- |
| Full-stack | `/projects` |
| Applied AI | `/projects?focus=ai` |
| Developer tools | `/projects?focus=tools` |
| Open source | `/open-source` |
| Research | `/research` |

The project collection remains three featured projects and two additional
projects, with 16 route entries. The previously excluded project is not part of
this work. No repository publication took place during this preview phase.
The owner subsequently approved verification and publication on 13 December
2026; see [Release verification](release-liquid-glass.md).

## Implemented motion and interaction

The central geometry and satellites use CSS 3D facets. Satellite labels are
stable links; only their decorative geometry rotates and floats. SVG connections
carry repeating light signals. The existing navigation motion control pauses
the network alongside the rest of the site. Reduced motion retains a static,
readable arrangement. Offscreen and hidden-document motion pauses, and visibility
listeners and observers clean up when the section unmounts.

The change adds no backend, API contract, storage, authentication, external
imagery, runtime dependency or additional WebGL renderer. It is a navigable map
of existing work, not an activity or performance dashboard.

## Verification

The local preview was checked in the browser at the managed preview address.
The desktop layout was inspected at 1348px. Responsive iframe widths of 320,
390, 768 and 1024px were also checked; their inner layout widths were 15px
narrower because the preview browser reserves a scrollbar. All five labels
stayed inside the viewport without pairwise overlap or horizontal overflow.

- The hero shortcut reached and focused the work-network heading.
- All five network links opened their intended existing destinations.
- The Applied AI link selected the three AI/search projects. The Developer
  tools link also worked in the mobile preview and selected two of five projects.
- Keyboard navigation reached the stable labels with a visible 3px focus outline.
- The global pause froze sampled solid transforms, float transforms and signal
  offsets across separate observations. Resume advanced the motion again.
- Scrolling the diagram completely offscreen set `data-visible="false"` and
  paused its animation. The desktop page retained one shared canvas.
- Source review confirmed the reduced-motion fallback, document-visibility
  listener, observer cleanup and the intact CSS 3D transform chain. Reduced
  motion and hidden-tab events were not separately emulated in this browser pass.

`npm run check` passed after the addition: ESLint with zero warnings, the existing
TypeScript configuration, all 26 tests, content/asset checks, and the production
build. Vite processed 428 modules. The route generator produced 16 entry pages,
`404.html` and the sitemap. The test suite remains focused on existing contact,
route and shared-scene lifecycle behavior; the new network interaction was
checked through the browser rather than implementation-mirroring unit tests.

`git diff --check` passed. The preview baseline HEAD was
`c4f726d2360a95a17803b2261e817c52d3f1cecc`. No commit, push or deployment was made.

## Files in this addition

- `src/components/HomeNetwork.jsx`: connected work map and visibility lifecycle.
- `src/styles/home-network.css`: faceted geometry, paths, responsive layout,
  keyboard focus, motion preferences and print fallback.
- `src/pages/Home.jsx`: network mounted immediately after the hero.
- `src/components/Hero.jsx`: work-area anchor link.
- `src/styles/home-premium.css`: wrapping and comfortable targets in the hero footline.
- `README.md` and this record: current preview scope and verification.
