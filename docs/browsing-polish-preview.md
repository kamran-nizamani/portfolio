# Project browsing and calm background preview

Date: 13 December 2026.

This records the intermediate local preview after the published multi-page redesign. It is based
on `c4f726d2360a95a17803b2261e817c52d3f1cecc` on local branch
`preview/browsing-polish`. No commit, push or deployment took place during this
intermediate preview phase.

**Historical scope:** the later Apple Liquid Glass-inspired light neutral preview
supersedes this navy/cyan presentation. Its current scope is 11 main routes plus
five project detail pages (16 route entries), five projects, and a revised
one-page résumé PDF. The changes and QA below describe only this intermediate
five-project preview; they are not validation of the later design. See
[liquid-glass-preview.md](liquid-glass-preview.md) for the current preview record.

## Changes

- The project collection has four topic filters: All projects, AI & search,
  Developer tools, and Research prototype. The selected filter is reflected in
  the URL, survives refresh, and follows browser history. Selecting the active
  filter does not create a redundant history entry.
- The repeated collection introduction is shorter. Project names link directly
  to their detail pages, and all existing verified technology tags are visible.
- Each detail page shows the existing contribution statement near its opening
  description, followed by links to its available sections. Previous and next
  project links continue through the five existing projects. The return link
  opens the complete collection at the corresponding card.
- Home includes a short preview of the three merged contributions in the
  existing evidence snapshot. It derives status, summaries, URLs and the check
  date from the central data. The open contribution remains separate on the
  Open source page. No new live PR verification is implied by this UI change.
- The portrait background now has one muted animated ring and fewer particles
  (16 desktop / 8 compact), with one slow steady rotation and a fixed camera.
  The rotating wireframe core was removed. Pause, reduced-motion handling,
  offscreen/tab visibility gates, and disposal behavior remain in place.
- React Router owns section scrolling and focus. Lenis no longer starts a
  second anchor animation. Anchor margins add 16 px to the document's existing
  header padding instead of counting the header offset twice.
- Clearing a technology selection returns focus to the visible selected filter.

At this intermediate stage, the original navy/cyan identity, separate pages, verified project content,
screenshots, contact workflow and dependency set are preserved. No new project
features, achievements, metrics or certificate links were added.

## Validation

- `npm run check` passed type checking, all 24 existing tests, content checks and
  production build. The three hero lifecycle tests cover reduced motion,
  visibility/context loss, and teardown. The final filter no-op guard was also
  exercised in the browser and included in the final build.
- All topic filters rendered the expected project IDs and counts (5, 3, 2, 1).
  Refresh preserved Developer tools; Back restored All after a repeated click
  on the active filter, with no redundant history step.
- Case-study title links, next-project navigation, destination focus, and return
  to the corresponding collection card worked. Query's backend notice remained
  visible and its live-demo action remained absent.
- Section headings landed below the fixed navigation: approximately 126 px from
  the desktop viewport top and 108 px in the mobile responsive view.
- Selecting TypeScript, visiting Projects, and clearing the selection focused
  the visible All projects button and removed the evidence banner.
- The animation pause control removed the canvas, and enabling it restored one
  canvas. The calmer scene was visually inspected in the running application.
- Home, project filters and AgentIQ detail were checked in the local responsive
  harness. At 390 px and 320 px iframe widths, the observed scrollable documents
  were 375 px and 305 px wide respectively, without horizontal overflow. Desktop
  Chromium reserves a scrollbar gutter; these are responsive layout checks,
  not physical-device certification.
- The Home contribution preview displayed the three existing merged entries.
  No broken loaded image was observed in the final responsive Home check.
- A Lenis missing-anchor warning found during early checks was resolved by
  removing its duplicate anchor handling. The final inspected console entries
  contained no new application warning or error after that fix. Browser
  extension metadata errors are outside the application.
- `git diff --check` passed.

No Lighthouse score, field performance improvement or OS-level reduced-motion
browser test is claimed. Reduced-motion behavior is covered by existing tests
and source review.

## Actual preview captures

- Portfolio-V2-Calm-Hero-Desktop.jpg
- Portfolio-V2-Polish-Projects-Desktop.jpg
- Portfolio-V2-Polish-Project-Detail.jpg
- Portfolio-V2-Polish-Projects-Mobile.jpg

These captures show the running local application. The responsive harness is
local-only, ignored by Git and excluded from the production build.

## Optional content still awaiting owner input

At this stage, certificate verification destinations, a preferred public résumé,
APIForge contribution scope, and the intended Quishing repository and role were
awaiting input. The later Liquid Glass preview provides a revised résumé. The
latest owner instruction excludes the removed private project; the other
evidence limits remain documented in `content-verification.md`.

The owner subsequently reviewed the later Liquid Glass preview and approved
verification and publication on 13 December 2026. See
[Release verification](release-liquid-glass.md) for that release's scope and checks.
