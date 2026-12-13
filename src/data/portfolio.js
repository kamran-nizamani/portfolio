// Source-checked portfolio content. See docs/content-verification.md before changing claims.
export const verifiedAt = '2026-12-13';

export const featuredProjects = [
  {
    id: 'agentiq',
    name: 'AgentIQ',
    category: 'AI EVALUATION',
    tagline: 'Evidence behind every evaluation.',
    problem:
      'Make AI coding-agent evaluations traceable to real engineering evidence.',
    built:
      'A TypeScript evaluation engine and React dashboard that collect GitHub and CI evidence, explain deterministic scores, and show missing evidence explicitly.',
    contribution:
      'Full-stack development, dashboard iteration, and API reliability fixes.',
    tags: ['TypeScript', 'React', 'Node.js', 'GitHub API', 'Supabase'],
    repo: 'https://github.com/kamran-nizamani/AgentIQ',
    demo: 'https://agent-iq-nu.vercel.app',
    image: '/projects/agentiq.jpg',
    imageLabel: 'Dashboard preview',
    imageAlt: 'AgentIQ actual application interface',
    scope:
      'Evaluations link back to repository and CI evidence. Scores are provisional when evidence is missing, and the optional Supabase run archive needs configuration.',
    evidence: [
      'https://github.com/kamran-nizamani/AgentIQ/blob/36893e9b73eb0784e25fb98835c9f6d3a5c48cb8/src/evaluation.ts',
      'https://github.com/kamran-nizamani/AgentIQ/blob/36893e9b73eb0784e25fb98835c9f6d3a5c48cb8/src/github-collector.ts',
      'https://github.com/kamran-nizamani/AgentIQ/blob/36893e9b73eb0784e25fb98835c9f6d3a5c48cb8/server/durable-store.ts',
      'https://github.com/kamran-nizamani/AgentIQ/blob/36893e9b73eb0784e25fb98835c9f6d3a5c48cb8/api/runs.ts',
      'https://github.com/kamran-nizamani/AgentIQ/commit/f32251c44d97fb6b4035a7cef18472bea336f875',
      'https://github.com/kamran-nizamani/AgentIQ/commit/71892d979d4cd39cb4a7b537c07c75937031098d',
    ],
    team: false,
    notice: null,
  },
  {
    id: 'repopilot',
    name: 'RepoPilot',
    category: 'DEVELOPER TOOLS',
    tagline: 'Understand the repository. Review the change.',
    problem:
      'Investigate repository issues while keeping proposed code changes reviewable.',
    built:
      'A Next.js workspace for repository analysis, ranked source retrieval, Gemini-assisted diagnosis, and exact patch proposals with an explicit approval step before GitHub writes.',
    contribution:
      'Full-stack implementation, repository scanning, and dashboard integration.',
    tags: ['Next.js', 'TypeScript', 'React', 'Gemini API', 'GitHub API'],
    repo: 'https://github.com/kamran-nizamani/RepoPilot',
    demo: 'https://repo-pilot-gamma.vercel.app',
    image: '/projects/repopilot.jpg',
    imageLabel: 'Repository analysis preview',
    imageAlt: 'RepoPilot actual application interface',
    scope:
      'Repository analysis feeds a reviewable patch workflow. AI diagnosis needs server-side Gemini credentials; isolated automated test execution is planned.',
    evidence: [
      'https://github.com/kamran-nizamani/RepoPilot/blob/2106f226457442d63e37c6342e34dfe1f8ab3b2b/app/api/context/route.ts',
      'https://github.com/kamran-nizamani/RepoPilot/blob/2106f226457442d63e37c6342e34dfe1f8ab3b2b/app/api/propose/route.ts',
      'https://github.com/kamran-nizamani/RepoPilot/blob/2106f226457442d63e37c6342e34dfe1f8ab3b2b/app/api/apply/route.ts',
      'https://github.com/kamran-nizamani/RepoPilot/blob/2106f226457442d63e37c6342e34dfe1f8ab3b2b/README.md',
      'https://github.com/kamran-nizamani/RepoPilot/commit/d51755fc02beaadbea50833d172ebfdf229be9df',
    ],
    team: false,
    notice: null,
  },
  {
    id: 'intelligentquery',
    name: 'Intelligent Query Analyzer & Search System',
    category: 'SEARCH & COMPILERS',
    tagline: 'Making the search process explainable.',
    problem:
      'Find relevant information across documents and source code with an explainable query pipeline.',
    built:
      'A compiler-assisted search workspace with browser-side document extraction, query analysis and MiniLM embeddings, backed by Supabase PostgreSQL full-text search and pgvector retrieval.',
    contribution:
      'Team contributor: Supabase integration, search and extraction fixes, and frontend improvements.',
    tags: [
      'Next.js',
      'TypeScript',
      'Python',
      'Supabase',
      'PostgreSQL',
      'pgvector',
    ],
    repo: 'https://github.com/kamran-nizamani/-intelligent-query-analyzer-and-search-system-',
    demo: null,
    image: '/projects/query-analyzer.jpg',
    imageLabel: 'Compiler interface',
    imageAlt:
      'Intelligent Query Analyzer & Search System actual application interface',
    scope:
      'Built with Amar Jaleel, Azhar Ali, and Faizan. The web app runs query analysis in the browser and uses Supabase for retrieval. A separate Python CLI supports local use.',
    evidence: [
      'https://github.com/kamran-nizamani/-intelligent-query-analyzer-and-search-system-/blob/dce58b8cdf7f64ee1aacfdf49dad8e79d6005687/README.md',
      'https://github.com/kamran-nizamani/-intelligent-query-analyzer-and-search-system-/blob/dce58b8cdf7f64ee1aacfdf49dad8e79d6005687/frontend/src/lib/api-client.ts',
      'https://github.com/kamran-nizamani/-intelligent-query-analyzer-and-search-system-/blob/dce58b8cdf7f64ee1aacfdf49dad8e79d6005687/frontend/src/lib/compiler-engine.ts',
      'https://github.com/kamran-nizamani/-intelligent-query-analyzer-and-search-system-/commit/537b3db508cd9697df5577913404fbc828eb74f2',
      'https://github.com/kamran-nizamani/-intelligent-query-analyzer-and-search-system-/commit/93ab484392b308b36825d65fa14f94ce8c6389d9',
    ],
    team: true,
    notice:
      'The deployed search backend is currently unavailable. The screenshot shows the browser compiler.',
  },
];

export const moreProjects = [
  {
    id: 'apiforge',
    name: 'APIForge',
    category: 'TEAM PROJECT',
    problem:
      'API contracts can drift between frontend, backend, validation, and documentation.',
    built:
      'A contract DSL compiler and browser workspace that generates OpenAPI, JSON Schema, TypeScript definitions, validators, and test scenarios from one source.',
    contribution:
      'Team project. Individual implementation scope is not documented here.',
    tags: ['TypeScript', 'Next.js', 'React', 'Monaco', 'Ajv'],
    repo: 'https://github.com/kamran-nizamani/APIForge',
    demo: 'https://api-forge-pink-zeta.vercel.app/workspace',
    image: '/projects/apiforge.png',
    imageLabel: 'Workspace preview',
    scope:
      'The workspace saves locally in the browser. Its compiler supports a focused JSON-body contract language and produces matching API artifacts.',
    evidence: [
      'https://github.com/kamran-nizamani/APIForge/blob/cd200b4a59e5eb36777e9938041cd20ddc096abe/README.md',
      'https://github.com/kamran-nizamani/APIForge/blob/cd200b4a59e5eb36777e9938041cd20ddc096abe/src/compiler/pipeline/compile.ts',
      'https://github.com/kamran-nizamani/APIForge/blob/cd200b4a59e5eb36777e9938041cd20ddc096abe/src/components/workspace/workspace-view.tsx',
      'https://github.com/kamran-nizamani/APIForge/blob/cd200b4a59e5eb36777e9938041cd20ddc096abe/package.json',
    ],
  },
  {
    id: 'amanatvote',
    name: 'AmanatVote',
    category: 'RESEARCH PROTOTYPE',
    problem:
      'Explore how institutional voting workflows can separate eligibility, ballot submission, and independent audit.',
    built:
      'A Next.js interface and FastAPI services for identity checks, blind voting credentials, encrypted ballot submission, election management, and Merkle-based inclusion auditing.',
    contribution:
      'CI and dependency fixes, privacy logging, and API configuration hardening.',
    tags: ['Python', 'FastAPI', 'Next.js', 'TypeScript', 'PostgreSQL'],
    repo: 'https://github.com/kamran-nizamani/AmanatVot',
    demo: 'https://amanat-vot.vercel.app',
    image: '/projects/amanatvote.jpg',
    imageLabel: 'Public interface',
    scope:
      'An academic research prototype exploring credential, ballot, and audit boundaries. Merkle proofs verify ballot inclusion; public-election readiness and end-to-end tally correctness remain outside its demonstrated scope.',
    evidence: [
      'https://github.com/kamran-nizamani/AmanatVot/blob/713a56015960c6cc781c0e2e4f71e53f2f4b0662/README.md',
      'https://github.com/kamran-nizamani/AmanatVot/blob/713a56015960c6cc781c0e2e4f71e53f2f4b0662/backend/ballot_service/app.py',
      'https://github.com/kamran-nizamani/AmanatVot/blob/713a56015960c6cc781c0e2e4f71e53f2f4b0662/auditor/verify_election.py',
      'https://github.com/kamran-nizamani/AmanatVot/blob/713a56015960c6cc781c0e2e4f71e53f2f4b0662/backend/requirements.txt',
      'https://github.com/kamran-nizamani/AmanatVot/blob/713a56015960c6cc781c0e2e4f71e53f2f4b0662/frontend/package.json',
      'https://github.com/kamran-nizamani/AmanatVot/blob/713a56015960c6cc781c0e2e4f71e53f2f4b0662/docs/LIMITATIONS.md',
    ],
  },
];

export const contributions = [
  {
    id: 'docling-project/docling-parse-519',
    number: 519,
    repository: 'docling-project/docling-parse',
    label: 'Docling Parse',
    title: 'fix: drop shapes entirely outside page bounds',
    summary:
      'Discard PDF shapes fully outside the page bounds while preserving intersecting shapes, order, and page-relative coordinates.',
    url: 'https://github.com/docling-project/docling-parse/pull/519',
    merged: true,
    state: 'closed',
    mergedAt: '2026-12-11T08:32:45Z',
  },
  {
    id: 'docling-project/docling-parse-453',
    number: 453,
    repository: 'docling-project/docling-parse',
    label: 'Docling Parse',
    title:
      'fix: honour declared MacRomanEncoding for FontSpecific Latin text fonts',
    summary:
      'Correct text decoding when a TrueType Latin font declares MacRomanEncoding but its FontSpecific metrics use a WinAnsi layout.',
    url: 'https://github.com/docling-project/docling-parse/pull/453',
    merged: true,
    state: 'closed',
    mergedAt: '2026-11-10T09:55:52Z',
  },
  {
    id: 'huggingface/transformers-46573',
    number: 46573,
    repository: 'huggingface/transformers',
    label: 'Hugging Face Transformers',
    title:
      'feat(pipelines): accept numpy arrays and tensors in ImageClassificationPipeline (#39607)',
    summary:
      'Allow image-classification preprocessing to accept NumPy arrays and PyTorch tensors directly.',
    url: 'https://github.com/huggingface/transformers/pull/46573',
    merged: true,
    state: 'closed',
    mergedAt: '2026-06-16T12:37:27Z',
  },
  {
    id: 'googleapis/mcp-toolbox-3673',
    number: 3673,
    repository: 'googleapis/mcp-toolbox',
    label: 'Google MCP Toolbox',
    title: 'Improve Spanner tool descriptions for graph queries',
    summary:
      'Clarify Spanner SQL tool descriptions and graph-query guidance for LLM agents; no tool behavior changes.',
    url: 'https://github.com/googleapis/mcp-toolbox/pull/3673',
    merged: false,
    state: 'open',
    mergedAt: null,
  },
];

export const certificates = [
  {
    id: 'ai-analysis',
    title: 'AI for Data Analysis',
    provider: 'Google Career Certificates',
    date: 'June 2024',
    url: null,
  },
  {
    id: 'data-science',
    title: 'Foundations of Data Science',
    provider: 'Google Career Certificates',
    date: 'April 2024',
    url: null,
  },
  {
    id: 'cyber-foundations',
    title: 'Foundations of Cybersecurity',
    provider: 'Google Cybersecurity Certificate',
    date: 'February 2024',
    url: null,
  },
  {
    id: 'security-risks',
    title: 'Play It Safe: Manage Security Risks',
    provider: 'Google Cybersecurity Certificate',
    date: 'March 2024',
    url: null,
  },
];
