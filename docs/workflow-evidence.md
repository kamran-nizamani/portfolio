# Workflow and skill evidence

Reviewed on **13 December 2026** for the local portfolio preview. No commits, pushes, merges, deployments, or GitHub writes were performed during this content work.

`src/data/experiences.js` describes source-verified workflows. Its inputs and outputs are explanatory labels, not responses from a running backend, measured results, or fabricated demonstrations. Selecting a workflow step must not imply that the portfolio executes the underlying service.

The existing project attribution in `src/data/portfolio.js` remains authoritative. Technology evidence establishes what a project contains; it does not establish sole authorship of the project or each linked file.

## Existing verification

Most links are reused verbatim from `portfolio.js`, `verification-featured.json`, and `verification-more.json`. All GitHub file links are pinned to the inspected repository revision. Contribution links identify the previously verified authored commits.

- AgentIQ: `36893e9b73eb0784e25fb98835c9f6d3a5c48cb8`
- RepoPilot: `2106f226457442d63e37c6342e34dfe1f8ab3b2b`
- Intelligent Query Analyzer & Search System: `dce58b8cdf7f64ee1aacfdf49dad8e79d6005687`
- APIForge: `cd200b4a59e5eb36777e9938041cd20ddc096abe`
- AmanatVote: `713a56015960c6cc781c0e2e4f71e53f2f4b0662`

## Additional files inspected for this change

The GitHub connector returned each complete UTF-8 file at the specified revision. These five files supplement the existing verification manifest; they were not added to `portfolio.js`.

| Verified source                                                                                                                                                                                                      | What it supports                                                                                                                                                                           |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [AgentIQ web package](https://github.com/kamran-nizamani/AgentIQ/blob/36893e9b73eb0784e25fb98835c9f6d3a5c48cb8/apps/web/package.json)                                                                                | React and React DOM dependencies, TypeScript checks, and Vite development/build scripts.                                                                                                   |
| [RepoPilot package](https://github.com/kamran-nizamani/RepoPilot/blob/2106f226457442d63e37c6342e34dfe1f8ab3b2b/package.json)                                                                                         | Next.js, React, TypeScript, and the declared Node.js runtime.                                                                                                                              |
| [Query browser embedder](https://github.com/kamran-nizamani/-intelligent-query-analyzer-and-search-system-/blob/dce58b8cdf7f64ee1aacfdf49dad8e79d6005687/frontend/src/lib/embeddings/web-embedder.ts)                | Browser-only Transformers.js feature extraction using pretrained `Xenova/all-MiniLM-L6-v2`, mean pooling, normalization, and 384-dimensional vectors.                                      |
| [Query Python CLI](https://github.com/kamran-nizamani/-intelligent-query-analyzer-and-search-system-/blob/dce58b8cdf7f64ee1aacfdf49dad8e79d6005687/semantic_search/cli.py)                                           | Separate local `index`, `explain`, and `search` commands, a SQLite-backed local index, compiler output, and a SentenceTransformer embedder.                                                |
| [Query Supabase migration](https://github.com/kamran-nizamani/-intelligent-query-analyzer-and-search-system-/blob/dce58b8cdf7f64ee1aacfdf49dad8e79d6005687/supabase/migrations/20261123_supabase_native_runtime.sql) | Source-defined PostgreSQL full-text and pgvector retrieval, reciprocal rank fusion, metadata, per-user policies, and a private document bucket. The migration was inspected, not executed. |

## Content boundaries

### AgentIQ

The four steps explain collection, evidence coverage, evaluation, and optional durable history. The evaluation source excludes unsupported test/safety dimensions and normalizes remaining weights when test/diff evidence is absent; the score is provisional. This is deterministic evaluation tooling, not evidence of training an AI model or universal scoring accuracy. The archive requires configured Supabase service credentials.

### RepoPilot

Context selection uses path and keyword heuristics with bounded file excerpts. It is not presented as embedding retrieval or AST analysis. The Gemini route requires server credentials and produces a structured proposal. The apply route requires an approval flag, configured GitHub access, and matching old text for existing-file patches. This describes source behavior, not a security certification. Automated isolated test execution remains planned in the existing project scope; no test execution claim was introduced.

### Intelligent Query Analyzer & Search System

The selected project remains the long-name repository from the existing portfolio data. No features from the separate `-IntelligentQuery-` repository were imported into the content.

The browser compiler is independent of Supabase retrieval. The deployed backend was unavailable during the recorded review, so the workflow overview, retrieval step, and Supabase evidence retain that limitation. No demo URL has been added. The SQL file establishes the intended retrieval implementation; it does not demonstrate a working deployment or a successful migration.

The Python CLI is described separately from the TypeScript browser and Supabase runtime. Query project ownership remains a team contribution with the existing verified personal scope.

### Skills and attribution

- All five group titles/icons and all 15 technology labels match the previous Skills component.
- JavaScript is supported here by browser and Node.js runtimes; the descriptions explicitly say that application source is primarily TypeScript. No unsupported standalone JavaScript implementation is claimed.
- AI / ML and NLP refer to integration of pretrained embeddings and deterministic agent-evaluation tooling. No model-training or benchmark achievement is claimed.
- APIForge entries describe the team project's framework and workspace; individual implementation scope remains unverified.
- AmanatVote entries keep the personal contribution limited to verified dependency, privacy-logging, and API-configuration work. The project remains an academic research prototype.
- Git entries link to verified authored commits. GitHub entries link to API integrations. Vercel entries use the already-verified AgentIQ and RepoPilot public URLs and describe only the interactions observed in `verification-featured.json`.

## Interface contract

The module exports `projectExperiences`, `skillGroups`, and `skillEvidence`. Each featured project has four uniquely identified steps, two decisions, and three evidence links. Every step provides `id`, `label`, `title`, `description`, `input`, `output`, and `source`. Decisions provide `title`, `detail`, and `source`; evidence provides `label`, `url`, and `kind` (`Source` or `Contribution`).

Skill evidence is keyed by the exact technology label. Each item provides `summary` and one to three `entries`, and every entry provides an existing `projectId`, `description`, and `source`. Entries describe project implementation; the interface should show the existing project contribution alongside them.
