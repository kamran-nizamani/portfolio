// Explanatory workflows, checked against pinned repository source on 2026-12-13.
// These inputs and outputs describe the implementation; they are not live runs.
// Keep personal contribution statements in portfolio.js as the attribution source.
// Additional source verification is recorded in docs/workflow-evidence.md.

const agentiqRoot =
  'https://github.com/kamran-nizamani/AgentIQ/blob/36893e9b73eb0784e25fb98835c9f6d3a5c48cb8';
const repopilotRoot =
  'https://github.com/kamran-nizamani/RepoPilot/blob/2106f226457442d63e37c6342e34dfe1f8ab3b2b';
const queryRoot =
  'https://github.com/kamran-nizamani/-intelligent-query-analyzer-and-search-system-/blob/dce58b8cdf7f64ee1aacfdf49dad8e79d6005687';
const apiforgeRoot =
  'https://github.com/kamran-nizamani/APIForge/blob/cd200b4a59e5eb36777e9938041cd20ddc096abe';
const amanatRoot =
  'https://github.com/kamran-nizamani/AmanatVot/blob/713a56015960c6cc781c0e2e4f71e53f2f4b0662';

const sources = {
  agentiqCollector: {
    label: 'GitHub evidence collector',
    url: `${agentiqRoot}/src/github-collector.ts`,
  },
  agentiqEvaluation: {
    label: 'Evaluation engine',
    url: `${agentiqRoot}/src/evaluation.ts`,
  },
  agentiqArchive: {
    label: 'Optional Supabase archive',
    url: `${agentiqRoot}/server/durable-store.ts`,
  },
  agentiqApi: {
    label: 'Run-list API',
    url: `${agentiqRoot}/api/runs.ts`,
  },
  agentiqWeb: {
    label: 'React and Vite configuration',
    url: `${agentiqRoot}/apps/web/package.json`,
  },
  agentiqCommit: {
    label: 'API reliability contribution',
    url: 'https://github.com/kamran-nizamani/AgentIQ/commit/f32251c44d97fb6b4035a7cef18472bea336f875',
  },
  repopilotContext: {
    label: 'Repository context route',
    url: `${repopilotRoot}/app/api/context/route.ts`,
  },
  repopilotProposal: {
    label: 'Gemini proposal route',
    url: `${repopilotRoot}/app/api/propose/route.ts`,
  },
  repopilotApply: {
    label: 'Approval and patch application',
    url: `${repopilotRoot}/app/api/apply/route.ts`,
  },
  repopilotRuntime: {
    label: 'Next.js and Node.js configuration',
    url: `${repopilotRoot}/package.json`,
  },
  repopilotCommit: {
    label: 'Repository-scan integration contribution',
    url: 'https://github.com/kamran-nizamani/RepoPilot/commit/d51755fc02beaadbea50833d172ebfdf229be9df',
  },
  queryReadme: {
    label: 'Project architecture and team',
    url: `${queryRoot}/README.md`,
  },
  queryApi: {
    label: 'Browser and Supabase integration',
    url: `${queryRoot}/frontend/src/lib/api-client.ts`,
  },
  queryCompiler: {
    label: 'Browser query compiler',
    url: `${queryRoot}/frontend/src/lib/compiler-engine.ts`,
  },
  queryEmbedder: {
    label: 'Browser MiniLM integration',
    url: `${queryRoot}/frontend/src/lib/embeddings/web-embedder.ts`,
  },
  queryCli: {
    label: 'Separate Python CLI',
    url: `${queryRoot}/semantic_search/cli.py`,
  },
  querySql: {
    label: 'PostgreSQL retrieval function',
    url: `${queryRoot}/supabase/migrations/20261123_supabase_native_runtime.sql`,
  },
  queryCommit: {
    label: 'Supabase and search contribution',
    url: 'https://github.com/kamran-nizamani/-intelligent-query-analyzer-and-search-system-/commit/537b3db508cd9697df5577913404fbc828eb74f2',
  },
  apiforgeWorkspace: {
    label: 'Team project workspace implementation',
    url: `${apiforgeRoot}/src/components/workspace/workspace-view.tsx`,
  },
  apiforgeRuntime: {
    label: 'Team project framework configuration',
    url: `${apiforgeRoot}/package.json`,
  },
  amanatService: {
    label: 'Research prototype ballot service',
    url: `${amanatRoot}/backend/ballot_service/app.py`,
  },
};

export const projectExperiences = {
  agentiq: {
    overview:
      'Follow repository and CI evidence into an explainable evaluation. Each stage makes the available evidence and its limits visible.',
    steps: [
      {
        id: 'collect',
        label: 'Collect',
        title: 'Bring the engineering evidence together',
        description:
          'The collector reads repository activity and available CI, review, and file-change records, then normalizes them into an evidence bundle.',
        input:
          'Repository activity, pull requests, and available workflow records',
        output: 'Structured evidence records linked to their GitHub sources',
        source: sources.agentiqCollector,
      },
      {
        id: 'coverage',
        label: 'Check coverage',
        title: 'Make missing evidence visible',
        description:
          'The evaluator checks for supporting test and diff evidence. Missing coverage is recorded explicitly and makes the score provisional.',
        input: 'Evidence bundle and the run being evaluated',
        output:
          'Available and missing evidence, with a score-status explanation',
        source: sources.agentiqEvaluation,
      },
      {
        id: 'evaluate',
        label: 'Evaluate',
        title: 'Explain how the score was reached',
        description:
          'Deterministic rules assess outcome, tests, efficiency, autonomy, and safety. The result includes dimension-level reasons, evidence references, and risk signals.',
        input: 'Supported evaluation dimensions and configured scoring weights',
        output: 'Score breakdown, reasons, risk signals, and recommendations',
        source: sources.agentiqEvaluation,
      },
      {
        id: 'archive',
        label: 'Archive',
        title: 'Keep a record when storage is configured',
        description:
          'An optional server-side Supabase store saves run summaries and detailed evaluations. The archive depends on configured service credentials.',
        input: 'Completed evaluation and configured Supabase storage',
        output: 'Persisted run details and a paginated list of summaries',
        source: sources.agentiqArchive,
      },
    ],
    decisions: [
      {
        title: 'Treat missing evidence explicitly',
        detail:
          'Absent test or diff evidence removes the corresponding dimension from the weighted score. The remaining weights are normalized, and the result is marked provisional.',
        source: sources.agentiqEvaluation,
      },
      {
        title: 'Keep persistence configurable',
        detail:
          'Durable history uses a server-side Supabase adapter. Its configuration is separate from the evaluation rules and is required before the archive can persist runs.',
        source: sources.agentiqArchive,
      },
    ],
    evidence: [
      { ...sources.agentiqCollector, kind: 'Source' },
      { ...sources.agentiqEvaluation, kind: 'Source' },
      { ...sources.agentiqCommit, kind: 'Contribution' },
    ],
  },
  repopilot: {
    overview:
      'Move from a repository question to source context, a proposed patch, and an explicit review step. Gemini diagnosis requires configured server credentials.',
    steps: [
      {
        id: 'inspect',
        label: 'Inspect',
        title: 'Start with the repository and question',
        description:
          'The context route validates a GitHub repository URL and reads its metadata, default branch, and file tree to locate relevant source files.',
        input: 'GitHub repository URL, a question, and an optional focus path',
        output: 'Repository metadata and a candidate file map',
        source: sources.repopilotContext,
      },
      {
        id: 'retrieve',
        label: 'Find context',
        title: 'Select source that can support a diagnosis',
        description:
          'Path and keyword heuristics rank candidate files. The route fetches bounded excerpts and preserves an explicitly requested focus file in the context.',
        input: 'Repository tree, query terms, and optional focus file',
        output: 'Ranked source excerpts with paths and truncation information',
        source: sources.repopilotContext,
      },
      {
        id: 'propose',
        label: 'Propose',
        title: 'Ask Gemini for a reviewable change',
        description:
          'The server sends retrieved context to Gemini and requests a structured diagnosis with risks, verification guidance, and exact old-text/new-text patches.',
        input:
          'Issue description, retrieved source, and configured Gemini access',
        output: 'Diagnosis and patch proposal for human inspection',
        source: sources.repopilotProposal,
      },
      {
        id: 'review',
        label: 'Review & apply',
        title: 'Require approval before the write path',
        description:
          'The apply route requires an approval flag and GitHub credentials. For existing files, it checks the old text against current content before writing to a branch and optionally opening a pull request.',
        input:
          'Reviewed patches, explicit approval, and configured GitHub access',
        output: 'Branch changes and, when requested, a pull request for review',
        source: sources.repopilotApply,
      },
    ],
    decisions: [
      {
        title: 'Keep retrieved context inspectable',
        detail:
          'Source selection uses path and keyword ranking, a focus-file override, and bounded excerpts. The returned paths and truncation flags show what context was actually provided.',
        source: sources.repopilotContext,
      },
      {
        title: 'Separate a proposal from a repository write',
        detail:
          'Proposal and apply routes are separate. The apply route checks for approval and verifies the proposed old text against current file content before replacing it.',
        source: sources.repopilotApply,
      },
    ],
    evidence: [
      { ...sources.repopilotProposal, kind: 'Source' },
      { ...sources.repopilotApply, kind: 'Source' },
      { ...sources.repopilotCommit, kind: 'Contribution' },
    ],
  },
  intelligentquery: {
    overview:
      'Explore the team project’s document-to-search pipeline and browser query compiler. Retrieval depends on Supabase; the deployed search backend is currently unavailable.',
    steps: [
      {
        id: 'extract',
        label: 'Extract',
        title: 'Turn a file into searchable chunks',
        description:
          'The web client extracts supported documents and code in the browser. Its indexing path retains source metadata and stores files and chunks through Supabase when connected.',
        input: 'A supported document or source-code file',
        output:
          'Text chunks with file, page, line, or symbol metadata where available',
        source: sources.queryApi,
      },
      {
        id: 'compile',
        label: 'Analyze query',
        title: 'Inspect the query before retrieval',
        description:
          'The browser compiler tokenizes the query, constructs a syntax tree, checks supported query semantics, and produces a structured search plan.',
        input: 'Search text with supported query filters',
        output:
          'Tokens, syntax tree, validation, and an optimized query representation',
        source: sources.queryCompiler,
      },
      {
        id: 'embed',
        label: 'Embed text',
        title: 'Represent query and chunk meaning',
        description:
          'Transformers.js loads a pretrained MiniLM feature-extraction model in the browser. Mean pooling and normalization produce vectors for semantic retrieval.',
        input: 'Query text or extracted document chunks',
        output: 'Normalized 384-dimensional text embeddings',
        source: sources.queryEmbedder,
      },
      {
        id: 'retrieve',
        label: 'Retrieve',
        title: 'Return ranked results with source locations',
        description:
          'The client calls Supabase to combine keyword and vector retrieval, then maps results back to their source locations. This stage needs the currently unavailable deployed backend.',
        input:
          'Structured query, embedding, filters, and a connected Supabase backend',
        output:
          'When connected: ranked text chunks with file and location references',
        source: sources.queryApi,
      },
    ],
    decisions: [
      {
        title: 'Keep query analysis in the browser',
        detail:
          'The explain operation runs the TypeScript compiler locally. Inspecting its stages is independent of the Supabase calls used for uploads, history, and retrieval.',
        source: sources.queryApi,
      },
      {
        title: 'Combine lexical and semantic ranking',
        detail:
          'The SQL retrieval function merges PostgreSQL full-text and pgvector candidate ranks using reciprocal rank fusion, while retaining filters and source metadata.',
        source: sources.querySql,
      },
    ],
    evidence: [
      { ...sources.queryCompiler, kind: 'Source' },
      { ...sources.queryApi, kind: 'Source' },
      { ...sources.queryCommit, kind: 'Contribution' },
    ],
  },
};

export const skillGroups = [
  {
    id: 'languages',
    title: 'Languages',
    icon: 'code',
    items: ['Python', 'JavaScript', 'TypeScript'],
  },
  {
    id: 'web',
    title: 'Web development',
    icon: 'layers',
    items: ['React', 'Next.js', 'Node.js'],
  },
  {
    id: 'ai',
    title: 'AI & machine learning',
    icon: 'terminal',
    items: ['AI / ML', 'NLP', 'LLM integrations'],
  },
  {
    id: 'backend',
    title: 'Backend & data',
    icon: 'database',
    items: ['FastAPI', 'PostgreSQL', 'Supabase'],
  },
  {
    id: 'workflow',
    title: 'Development workflow',
    icon: 'branch',
    items: ['Git', 'GitHub', 'Vercel'],
  },
];

export const skillEvidence = {
  Python: {
    summary:
      'Local search tooling and Python API services in the verified projects.',
    entries: [
      {
        projectId: 'intelligentquery',
        description:
          'A separate Python CLI indexes local files, explains queries, and searches a local SQLite-backed index. It is distinct from the browser and Supabase web app.',
        source: sources.queryCli,
      },
      {
        projectId: 'amanatvote',
        description:
          'The research prototype includes Python ballot services. My verified updates cover dependencies, privacy logging, and API configuration.',
        source: sources.amanatService,
      },
    ],
  },
  JavaScript: {
    summary:
      'Browser and Node.js runtimes across the projects, with most application logic authored in TypeScript.',
    entries: [
      {
        projectId: 'agentiq',
        description:
          'The React web application uses Vite and TypeScript to build its browser JavaScript.',
        source: sources.agentiqWeb,
      },
      {
        projectId: 'repopilot',
        description:
          'The Next.js application declares Node.js as its runtime and TypeScript for application development.',
        source: sources.repopilotRuntime,
      },
    ],
  },
  TypeScript: {
    summary:
      'Typed application logic for evaluation, repository tooling, and query analysis.',
    entries: [
      {
        projectId: 'agentiq',
        description:
          'Evaluation types connect evidence, scoring policy, coverage status, and detailed results.',
        source: sources.agentiqEvaluation,
      },
      {
        projectId: 'repopilot',
        description:
          'Typed route logic gathers repository context and returns ranked source excerpts.',
        source: sources.repopilotContext,
      },
      {
        projectId: 'intelligentquery',
        description:
          'The browser compiler represents tokens, syntax trees, and search plans in TypeScript.',
        source: sources.queryCompiler,
      },
    ],
  },
  React: {
    summary: 'React interfaces for dashboards and browser workspaces.',
    entries: [
      {
        projectId: 'agentiq',
        description: 'React powers the evaluation dashboard, built with Vite.',
        source: sources.agentiqWeb,
      },
      {
        projectId: 'repopilot',
        description:
          'The repository-analysis workspace uses React through Next.js.',
        source: sources.repopilotRuntime,
      },
      {
        projectId: 'apiforge',
        description:
          'This team project has a React workspace for contract editing and generated artifacts. Individual implementation scope remains unverified.',
        source: sources.apiforgeWorkspace,
      },
    ],
  },
  'Next.js': {
    summary:
      'Web applications with browser interfaces and server route handlers.',
    entries: [
      {
        projectId: 'repopilot',
        description:
          'Next.js route handlers fetch repository context and support the diagnosis workflow.',
        source: sources.repopilotContext,
      },
      {
        projectId: 'intelligentquery',
        description:
          'The team project uses Next.js for its search workspace and browser query analyzer.',
        source: sources.queryReadme,
      },
      {
        projectId: 'apiforge',
        description:
          'Next.js hosts this team project’s contract workspace; the package manifest records its framework dependencies.',
        source: sources.apiforgeRuntime,
      },
    ],
  },
  'Node.js': {
    summary: 'Server execution for HTTP APIs and Next.js applications.',
    entries: [
      {
        projectId: 'agentiq',
        description:
          'The run-list endpoint uses Node HTTP request and response types, bounded pagination, and JSON error responses.',
        source: sources.agentiqApi,
      },
      {
        projectId: 'repopilot',
        description:
          'The project declares a Node.js runtime for its Next.js server and API routes.',
        source: sources.repopilotRuntime,
      },
    ],
  },
  'AI / ML': {
    summary: 'Applied model integration and evidence-based evaluation tooling.',
    entries: [
      {
        projectId: 'intelligentquery',
        description:
          'A pretrained MiniLM model generates browser-side embeddings for semantic search.',
        source: sources.queryEmbedder,
      },
      {
        projectId: 'agentiq',
        description:
          'Coding-agent evaluation uses explicit scoring rules, evidence references, and provisional status when coverage is incomplete.',
        source: sources.agentiqEvaluation,
      },
    ],
  },
  NLP: {
    summary:
      'Text embeddings connect natural-language queries with document chunks.',
    entries: [
      {
        projectId: 'intelligentquery',
        description:
          'Transformers.js applies MiniLM feature extraction with mean pooling and normalization to represent text for retrieval.',
        source: sources.queryEmbedder,
      },
    ],
  },
  'LLM integrations': {
    summary:
      'Server-side Gemini integration for repository diagnosis and patch proposals.',
    entries: [
      {
        projectId: 'repopilot',
        description:
          'The proposal route sends source context to Gemini, requests structured patch output, and handles transient provider failures with bounded retries.',
        source: sources.repopilotProposal,
      },
    ],
  },
  FastAPI: {
    summary: 'Python HTTP services within an academic voting prototype.',
    entries: [
      {
        projectId: 'amanatvote',
        description:
          'FastAPI serves the prototype’s ballot endpoints. My documented work covers configuration, privacy logging, and dependency fixes.',
        source: sources.amanatService,
      },
    ],
  },
  PostgreSQL: {
    summary:
      'Database-backed search with full-text indexing and vector retrieval.',
    entries: [
      {
        projectId: 'intelligentquery',
        description:
          'The Supabase schema includes PostgreSQL full-text search, pgvector similarity, source metadata, and a reciprocal-rank-fusion retrieval function.',
        source: sources.querySql,
      },
    ],
  },
  Supabase: {
    summary:
      'Managed data and storage integration across two verified projects.',
    entries: [
      {
        projectId: 'intelligentquery',
        description:
          'The client connects user sessions, document storage, chunk indexing, search history, and retrieval RPCs. The deployed backend is currently unavailable.',
        source: sources.queryApi,
      },
      {
        projectId: 'agentiq',
        description:
          'An optional server-side Supabase adapter persists evaluation runs when service credentials are configured.',
        source: sources.agentiqArchive,
      },
    ],
  },
  Git: {
    summary:
      'Version-controlled implementation changes linked to authored commits.',
    entries: [
      {
        projectId: 'agentiq',
        description:
          'A verified contribution improves API error handling and token fallback behavior.',
        source: sources.agentiqCommit,
      },
      {
        projectId: 'repopilot',
        description:
          'A verified contribution connects security and dependency scans to the workspace.',
        source: sources.repopilotCommit,
      },
      {
        projectId: 'intelligentquery',
        description:
          'A verified contribution updates Supabase integration, search, and document extraction.',
        source: sources.queryCommit,
      },
    ],
  },
  GitHub: {
    summary:
      'GitHub API integration for repository evidence and reviewable changes.',
    entries: [
      {
        projectId: 'agentiq',
        description:
          'The collector gathers commits, pull requests, workflow records, and related evidence through GitHub interfaces.',
        source: sources.agentiqCollector,
      },
      {
        projectId: 'repopilot',
        description:
          'The apply route uses GitHub APIs to write reviewed patches to a branch and optionally open a pull request.',
        source: sources.repopilotApply,
      },
    ],
  },
  Vercel: {
    summary: 'Public project interfaces checked on their Vercel deployments.',
    entries: [
      {
        projectId: 'agentiq',
        description:
          'The public dashboard loaded repository and workflow data during the preview review.',
        source: {
          label: 'Verified AgentIQ interface',
          url: 'https://agent-iq-nu.vercel.app',
        },
      },
      {
        projectId: 'repopilot',
        description:
          'The public workspace completed a read-only repository analysis during the preview review.',
        source: {
          label: 'Verified RepoPilot interface',
          url: 'https://repo-pilot-gamma.vercel.app',
        },
      },
    ],
  },
};
