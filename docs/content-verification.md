# Portfolio V2 — content verification record

## Scope and date

This record documents the evidence used to prepare Portfolio V2 on **13 December 2026**. It accompanies [verification-featured.json](verification-featured.json), [verification-more.json](verification-more.json), and the displayed content in [`src/data/portfolio.js`](../src/data/portfolio.js).

The original evidence review was read-only; the earlier portfolio release was published later under a separate approval, as recorded in [preview-validation.md](preview-validation.md). The subsequent Apple Liquid Glass-inspired light neutral frontend is a new local preview with no commit, push or deployment. This document records content decisions, not current build, dependency-audit or visual-test results; those belong in [liquid-glass-preview.md](liquid-glass-preview.md).

**Current scope:** the collection contains three featured and two additional projects. The owner's latest explicit instruction excludes SCAR OS from the portfolio; earlier inclusion instructions are superseded. The application has 11 main pages and five project detail pages, for 16 static route entries. The current preview also adds a revised one-page résumé PDF generated from trusted current records; the earlier unverified PDF remains retired.

### What the evidence establishes

- **Repository source review** establishes which implementations exist in the inspected revision. It does not establish operational availability, security assurance, or sole authorship.
- **Authored commits and PR records** support the specific contribution statements below. Repository ownership alone is insufficient to establish personal implementation scope.
- **Live observations** establish only the page or interaction described in the JSON records. A successful HTTP response or visible dashboard is not an end-to-end test.
- **Actual screenshots** establish the displayed interface at the captured state. They do not prove that every feature behind that interface works.

In `verification-featured.json`, `demoVerified: true` refers to the bounded observations in `demoVerification`. It must not be interpreted as a complete application validation.

## Featured projects

### AgentIQ

- Repository: [kamran-nizamani/AgentIQ](https://github.com/kamran-nizamani/AgentIQ).
- Inspected revision: `36893e9b73eb0784e25fb98835c9f6d3a5c48cb8`.
- Source supports a TypeScript evaluation engine, GitHub/CI evidence collection, a React dashboard, deterministic scoring, and explicit missing-evidence states. Relevant sources include [`src/evaluation.ts`](https://github.com/kamran-nizamani/AgentIQ/blob/36893e9b73eb0784e25fb98835c9f6d3a5c48cb8/src/evaluation.ts), [`src/github-collector.ts`](https://github.com/kamran-nizamani/AgentIQ/blob/36893e9b73eb0784e25fb98835c9f6d3a5c48cb8/src/github-collector.ts), and [`server/durable-store.ts`](https://github.com/kamran-nizamani/AgentIQ/blob/36893e9b73eb0784e25fb98835c9f6d3a5c48cb8/server/durable-store.ts).
- Displayed personal contribution is limited to full-stack development, dashboard iteration, and API reliability fixes, with authored commit evidence recorded in the JSON.
- Live observation: the overview loaded actual GitHub Actions data; missing test/diff evidence was explicitly unassessed. No general accuracy, success-rate, or performance result was established.
- Limits: the optional Supabase archive requires configuration; scores are provisional where supporting evidence is missing. Do not describe the system as universally accurate or completely automated.

### RepoPilot

- Repository: [kamran-nizamani/RepoPilot](https://github.com/kamran-nizamani/RepoPilot).
- Inspected revision: `2106f226457442d63e37c6342e34dfe1f8ab3b2b`.
- Source supports repository analysis, source retrieval, Gemini-assisted proposals, and an approval step before branch/PR writes. See [`app/api/context/route.ts`](https://github.com/kamran-nizamani/RepoPilot/blob/2106f226457442d63e37c6342e34dfe1f8ab3b2b/app/api/context/route.ts), [`app/api/propose/route.ts`](https://github.com/kamran-nizamani/RepoPilot/blob/2106f226457442d63e37c6342e34dfe1f8ab3b2b/app/api/propose/route.ts), and [`app/api/apply/route.ts`](https://github.com/kamran-nizamani/RepoPilot/blob/2106f226457442d63e37c6342e34dfe1f8ab3b2b/app/api/apply/route.ts).
- Displayed contribution covers full-stack implementation, repository scanning, and dashboard integration. The record includes an authored implementation commit; it does not establish exclusive authorship of every feature.
- Live observation: the landing page and dashboard loaded; **Analyze RepoPilot** completed a read-only scan showing languages, files, recent commits, and metadata.
- Gemini requests, patch application, and GitHub write/PR actions were not executed. Automated isolated test execution remains roadmap work. Source-level approval logic is not an independent security assessment of production authorization.

### Intelligent Query Analyzer & Search System

- Selected repository: [kamran-nizamani/-intelligent-query-analyzer-and-search-system-](https://github.com/kamran-nizamani/-intelligent-query-analyzer-and-search-system-).
- Inspected revision: `dce58b8cdf7f64ee1aacfdf49dad8e79d6005687`.
- Source supports browser-side extraction and query analysis, MiniLM embeddings, and Supabase PostgreSQL full-text/pgvector retrieval. See the [README](https://github.com/kamran-nizamani/-intelligent-query-analyzer-and-search-system-/blob/dce58b8cdf7f64ee1aacfdf49dad8e79d6005687/README.md), [`frontend/src/lib/api-client.ts`](https://github.com/kamran-nizamani/-intelligent-query-analyzer-and-search-system-/blob/dce58b8cdf7f64ee1aacfdf49dad8e79d6005687/frontend/src/lib/api-client.ts), and [`frontend/src/lib/compiler-engine.ts`](https://github.com/kamran-nizamani/-intelligent-query-analyzer-and-search-system-/blob/dce58b8cdf7f64ee1aacfdf49dad8e79d6005687/frontend/src/lib/compiler-engine.ts).
- This is a team project listing Amar Jaleel, Azhar Ali, Faizan, and Kamran Khan. Kamran's displayed role is a team contribution to Supabase integration, search/extraction fixes, and frontend improvements. Do not imply sole authorship.
- The deployed application uses a browser/Supabase architecture. Python CLI/core code exists separately; it should not be presented as a deployed FastAPI backend.
- Live observation: the application shell and browser Query Analyzer rendered, but the deployment reported **Supabase connection unavailable**. Search, uploads, history, and analytics could not be verified as functioning.
- **Portfolio decision:** omit the public live-demo action. Keep the actual compiler screenshot with a notice that the deployed search backend was unavailable. Restore a demo action only after verifying the affected workflows.

The shorter [`kamran-nizamani/-IntelligentQuery-`](https://github.com/kamran-nizamani/-IntelligentQuery-) repository is a distinct candidate with a newer compiler/VM/studio implementation. Its README, metadata, and tree were inspected, but its live interface was not opened. V2 uses the long-name repository matching the requested project title; do not silently combine or exchange their claims, screenshots, or contribution evidence.

## Additional projects and attribution limits

| Project | Evidence and inspected revision | Verified observation | Attribution and limits |
| --- | --- | --- | --- |
| [APIForge](https://github.com/kamran-nizamani/APIForge) | `cd200b4a59e5eb36777e9938041cd20ddc096abe`; README, compiler pipeline, workspace component, and package manifest | Workspace URL returned HTTP 200 with the APIForge title. Interactive compilation/validation workflows were not exercised. The screenshot is an existing repository asset. | Display as a **team project**. Queried author-filtered commits did not identify Kamran's exact implementation scope, and the presentation does not supply team names. Do not infer specific personal ownership. Browser-local storage and a JSON-body contract subset are supported; no backend account system or AI feature was established. |
| [AmanatVote](https://github.com/kamran-nizamani/AmanatVot) | `713a56015960c6cc781c0e2e4f71e53f2f4b0662`; README, ballot service, standalone auditor, dependency manifests, and limitations | Public homepage returned HTTP 200 and was captured. Authentication, identity checks, ballot submission, tallying, and backend workflows were not exercised. | Verified authored updates cover CI/dependency compatibility, privacy logging, CORS/API configuration, and key/token hardening. Present as a **research prototype**. Do not claim election certification, complete anonymity/coercion resistance, production biometric effectiveness, or end-to-end tally correctness from Merkle inclusion proofs. |

The complete pinned source URLs and authored commits for these projects are in [verification-more.json](verification-more.json). APIForge's absence of matching authored commits is a limit of the evidence checked; it is not proof that Kamran made no contribution.

**Quishing Detection remains omitted.** The verification record identifies two possible external team repositories, but the intended repository and Kamran's personal role were unresolved. Confirm those details before adding project ownership or contribution claims.

## Open-source contribution status

Each PR below was fetched individually. The recorded status snapshot is **13 December 2026**, at `09:14:06Z`; timestamps in the source JSON are UTC. The display counts these selected examples, not all of the author's contributions.

| Pull request | Status in snapshot | Merge date | Scope represented |
| --- | --- | --- | --- |
| [Docling Parse #519](https://github.com/docling-project/docling-parse/pull/519) | Merged | 11 December 2026 | Discard shapes entirely outside page bounds while preserving intersecting shapes and ordering. |
| [Docling Parse #453](https://github.com/docling-project/docling-parse/pull/453) | Merged | 10 November 2026 | Respect declared MacRoman encoding for affected FontSpecific Latin text fonts. |
| [Transformers #46573](https://github.com/huggingface/transformers/pull/46573) | Merged | 16 June 2026 | Accept NumPy arrays and PyTorch tensors in image-classification preprocessing. |
| [Google MCP Toolbox #3673](https://github.com/googleapis/mcp-toolbox/pull/3673) | Open; not merged | — | Improve Spanner tool descriptions and graph-query guidance; no tool behavior change. |

All four records identify `kamran-nizamani` as author. Re-fetch the PRs before changing status labels or the verification date. An open state alone does not establish reviewer approval or merge readiness.

## Screenshot provenance

These five assets depict the actual interfaces of the five included projects. No substitute application screens were generated. `verification-more.json` records the original source, dimensions, byte size, SHA-256, and whether the saved asset is unaltered.

| Portfolio asset | Source | Capture/provenance note |
| --- | --- | --- |
| [`public/projects/agentiq.jpg`](../public/projects/agentiq.jpg) | [AgentIQ dashboard](https://agent-iq-nu.vercel.app/) | Live dashboard captured 13 December 2026, after the bounded GitHub Actions observation. 1348 × 926. |
| [`public/projects/repopilot.jpg`](../public/projects/repopilot.jpg) | [RepoPilot dashboard](https://repo-pilot-gamma.vercel.app/dashboard) | Live workspace captured 13 December 2026, after a read-only repository analysis. 1348 × 926. |
| [`public/projects/query-analyzer.jpg`](../public/projects/query-analyzer.jpg) | [Query Analyzer deployment](https://intelligent-query-analyzer-and-sear-one.vercel.app/) | Actual browser compiler interface captured 13 December 2026, with the search-backend limitation recorded above. 1363 × 936. |
| [`public/projects/amanatvote.jpg`](../public/projects/amanatvote.jpg) | [AmanatVote public homepage](https://amanat-vot.vercel.app/) | Public homepage captured 13 December 2026. No authenticated or backend workflow was exercised. 1363 × 936. |
| [`public/projects/apiforge.png`](../public/projects/apiforge.png) | [Pinned repository screenshot](https://github.com/kamran-nizamani/APIForge/blob/cd200b4a59e5eb36777e9938041cd20ddc096abe/docs/screenshots/workspace-dark.png) | Original `workspace-dark.png` from the inspected repository, retrieved 13 December 2026. Original capture date is unknown; this is not a new live-demo capture. 1440 × 900. |

The original portfolio portrait is reused from `public/profile.png`. Screenshot framing in the UI may crop the preview; the enlarged view uses the supplied image asset.

## Courses, résumé, and other withheld claims

The four course entries retain titles, providers, and dates from the existing owner-maintained portfolio record. Verification URLs or certificate documents were not available for independent validation. Their data URLs remain `null`, and V2 does not render nonfunctional **View certificate** actions or label the credentials independently verified.

The earlier unverified résumé PDF remains retired in git history. It included unsupported or stale claims, including a Prepioneer URL that pointed to the portfolio, a “sub-1s Lighthouse” statement, fixed crop-model dataset/accuracy figures, and research assertions that were not validated for V2. The current preview supplies a new [one-page résumé PDF](../public/Kamran-Khan-Resume.pdf), generated from trusted current education, project, contribution and contact records. This is a revised document, not restoration of the old claims. The `/resume` page also supports browser print/save PDF.

The LinkedIn destination is now [linkedin.com/in/kamran-khan22](https://www.linkedin.com/in/kamran-khan22), the link appearing twice in the current [owner-maintained GitHub profile README](https://github.com/kamran-nizamani/kamran-nizamani/blob/aa0f55a2a28e4ced6bee95ed180d73e2d2a2390f/README.md). This establishes the owner-configured destination; the LinkedIn platform profile itself was not independently verified. The different link from the old portfolio is not reused.

The visible research text is framed as academic interest rather than a verified publication or performance result. Avoid fabricated paper links, deployment claims, user counts, model-accuracy figures, and performance scores.

## Maintaining this record

1. Verify a claim against the relevant repository revision and, where applicable, an authored commit or PR. Keep team attribution explicit.
2. Record precisely which live interaction was exercised. Do not broaden a page-load check into a working-backend or end-to-end claim.
3. Add actual screenshots with source URL, capture/retrieval date, and provenance metadata. Keep unavailable workflows visible in the accompanying limitation.
4. Update the data, this record, and the evidence JSON together. Refresh PR status separately from project-source checks.
5. Keep editorial instructions and evidence limits in documentation; write concise, factual descriptions in the public interface.
