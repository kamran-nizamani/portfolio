# Liquid Glass portfolio — release verification

Date: 13 December 2026 (Asia/Karachi).

## Approval and scope

The owner explicitly approved final verification and publication after reviewing
the working desktop/mobile Liquid Glass preview and the connected homepage
animation. This approval covers the accumulated frontend preview based on
`c4f726d2360a95a17803b2261e817c52d3f1cecc`, including the earlier browsing polish,
separate pages, continuous feature workflows and homepage work-area network.

The project collection remains three featured projects and two additional
projects. The owner's excluded project remains absent from portfolio source,
public metadata and generated routes. The application remains React/Vite with
React Router; there is no new backend, authentication, database or contact API.
Contact and Apply continue to prepare an editable email draft or copy text for
the visitor. They do not claim that an email was sent or an application stored.

The existing Node 24 GitHub Pages workflow, `main` deployment branch, domain
configuration and static route generator remain in use. Local inspection pages,
dependencies and generated output are ignored by Git. There are 11 main pages
and five project detail pages, with a separate 404 entry and sitemap.

## Clean-install verification

After the owner's approval:

- `git fetch origin` confirmed that `origin/main` still matched the preview
  baseline, with no remote changes to reconcile.
- `npm ci` completed from the release package manifests.
- `npm run check` passed: ESLint with zero lint warnings, the existing TypeScript
  configuration, all 26 tests, the content/asset gate and production build.
- Vite processed 428 modules and generated the shared application assets.
  The route-generation step produced 16 entry pages, `404.html` and `sitemap.xml`.
- `npm audit --json` reported zero known vulnerabilities across 379 reported
  dependencies. This is a dated advisory check, not a security guarantee.

The install emitted an ESLint 9 support/deprecation notice and npm reported
the environment's `http-proxy` configuration warning. Neither failed the
install, validation or build. The TypeScript configuration retains `allowJs`
without JavaScript-wide `checkJs`; lint and targeted behavior tests cover the
JavaScript application.

The final source review found all 49 JS/JSX/CSS source files reachable from
`main.jsx`, with no unresolved local imports, unused new source files, accidental
debug statements or local-preview URLs. Existing draft protection and route,
dialog and animation lifecycle contracts were retained. `git diff --check`
passed, and the hosting workflow/domain files have no changes in this release.

Implementation commit: `a6bd7a5` (`feat(portfolio): add Liquid Glass pages and
continuous 3D work visuals`).

## Content and asset rechecks

All five displayed repository URLs resolved through GitHub and remained public.
The four displayed demo URLs returned HTTP 200 with their expected project
titles. These destination checks do not assert complete backend functionality.
The Query Analyzer demo action remains omitted because its backend availability
was not established. No unavailable certificate-verification action is exposed.

All five screenshot assets matched their recorded SHA-256 hashes, dimensions
and sizes. The resume is a readable one-page PDF with actual link annotations
and no excluded-project text. Existing provenance and scope limitations remain
in [Content verification](content-verification.md).

The four selected pull requests were rechecked individually through GitHub:
Docling Parse #519 and #453 and Transformers #46573 remain merged; Google MCP
Toolbox #3673 remains open and unmerged. This is a selected contribution list,
not a claimed complete account-wide contribution count.

The public GitHub profile and existing website responded successfully. LinkedIn
returned HTTP 999 to the verification request, so that profile could not be
independently inspected. Its exact URL and the email address still match the
owner-maintained GitHub profile README. No email was sent or delivery tested.

## Browser verification already completed on the release candidate

The preceding preview review exercised real routes and interactions, the
homepage shortcut, all five work-network destinations, project filters, motion
pause/resume and keyboard focus. Responsive iframe widths of 320, 390, 768 and
1024px showed no label overlap or horizontal overflow. These checks used desktop
Chromium at different widths, not physical mobile devices.

The homepage network freezes its shapes and signal paths when paused, and
offscreen motion stops. It adds CSS/SVG geometry without another WebGL renderer;
the site retains one shared canvas. Source review confirmed reduced-motion and
hidden-document behavior and listener/observer cleanup. See
[Homepage network verification](home-network-preview.md) and
[Site-wide motion verification](sitewide-3d-preview.md) for exact observation limits.

Production verification follows the push: confirm the GitHub Pages workflow's
result and the deployed assets, then inspect the public homepage and deep links
at `https://kamrandev.me/`. This document records pre-release evidence; it does
not claim a deployment result before the workflow finishes.
