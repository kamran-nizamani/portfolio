# Additional project evidence

Reviewed 14 December 2026 (Asia/Karachi). The owner approved the five additions. All five repositories were individually confirmed public and non-fork; repository implementation files and relevant authored commits were inspected. No new backend, runtime dependency or hosting configuration was added. The portfolio retains its five prior projects and generates 21 route entries. The excluded project remains absent from browser-facing source.

## Predictive Maintenance — LSTM

- [Repository](https://github.com/kamran-nizamani/rul-lstm-cmapss)
- Reviewed revision: `a725574a1afa688b1354a978fe3175a95b3e79b7`
- Evidence: [README.md](https://github.com/kamran-nizamani/rul-lstm-cmapss/blob/a725574a1afa688b1354a978fe3175a95b3e79b7/README.md), [gui/rul_core.py](https://github.com/kamran-nizamani/rul-lstm-cmapss/blob/a725574a1afa688b1354a978fe3175a95b3e79b7/gui/rul_core.py)
- [Authored commit](https://github.com/kamran-nizamani/rul-lstm-cmapss/commit/a725574a1afa688b1354a978fe3175a95b3e79b7): Team project; authored repository commits add the LSTM experiment and refactor the GUI, plots, tests and CI.
- Scope: Academic experiment comparing windows of 10, 30 and 50 cycles. The reported FD001 results beat the average-RUL baseline, but FD003 transfer did not. One seed per window; no hyperparameter tuning. Results are notebook-reported, not independently reproduced here.
- Presentation: No verified hosted demo or application screenshot is available; the repository includes experiment plots and run instructions.

## AutoBugFix (BugFlow AI)

- [Repository](https://github.com/kamran-nizamani/AutoBugFix)
- Reviewed revision: `89cdc77c3ade8262dd4cd0fa352f115a38b660d1`
- Evidence: [README.md](https://github.com/kamran-nizamani/AutoBugFix/blob/89cdc77c3ade8262dd4cd0fa352f115a38b660d1/README.md), [server.ts](https://github.com/kamran-nizamani/AutoBugFix/blob/89cdc77c3ade8262dd4cd0fa352f115a38b660d1/server.ts)
- [Authored commit](https://github.com/kamran-nizamani/AutoBugFix/commit/bbf5e2e626b53b87f94f7f80d49a5ce6a5c20e75): Authored repository updates to the project and server API, including error handling and health-check documentation.
- Scope: AI calls require provider configuration. The code includes optional MongoDB integration; persistence, AI responses and production security were not independently exercised.
- Presentation: Repository implementation reviewed; hosted demo and interface screenshot could not be independently verified.

## DocSpace

- [Repository](https://github.com/kamran-nizamani/docspace)
- Reviewed revision: `9c122e93586d2864cad56e62992a5fd6cd69787c`
- Evidence: [README.md](https://github.com/kamran-nizamani/docspace/blob/9c122e93586d2864cad56e62992a5fd6cd69787c/README.md), [src/lib/documents.js](https://github.com/kamran-nizamani/docspace/blob/9c122e93586d2864cad56e62992a5fd6cd69787c/src/lib/documents.js)
- [Authored commit](https://github.com/kamran-nizamani/docspace/commit/b160004f37a4764a7ee55218df7c039cfc6113a6): Authored the MVP application foundation and document utilities.
- Scope: Browser-local prototype: account switching is simulated, not secure authentication; sharing does not synchronize across devices. Not intended for confidential documents.
- Presentation: Repository documents a hosted app, but live availability and a screenshot could not be independently verified.

## OpenResearch

- [Repository](https://github.com/kamran-nizamani/OpenReseach)
- Reviewed revision: `67e430559db8a3a34efac0f4de829cf4743749f3`
- Evidence: [README.md](https://github.com/kamran-nizamani/OpenReseach/blob/67e430559db8a3a34efac0f4de829cf4743749f3/README.md), [src/main.jsx](https://github.com/kamran-nizamani/OpenReseach/blob/67e430559db8a3a34efac0f4de829cf4743749f3/src/main.jsx)
- [Authored commit](https://github.com/kamran-nizamani/OpenReseach/commit/3e3657edfc1d48ef9d15b61daaacf02c677e2c92): Authored frontend implementation and upgrades, including GitHub Pages deployment configuration.
- Scope: Frontend-first prototype with bundled sample paper data. Live literature retrieval, LLM-generated research briefs and durable account storage are not established integrations.
- Presentation: Implementation overview only; live deployment and application screenshot have not been independently verified.

## Aether AI Engineer

- [Repository](https://github.com/kamran-nizamani/aether-ai-engineer)
- Reviewed revision: `d00af621796367e429bf9047587ef3198e8e5c43`
- Evidence: [README.md](https://github.com/kamran-nizamani/aether-ai-engineer/blob/d00af621796367e429bf9047587ef3198e8e5c43/README.md), [aether/__main__.py](https://github.com/kamran-nizamani/aether-ai-engineer/blob/d00af621796367e429bf9047587ef3198e8e5c43/aether/__main__.py)
- [Authored commit](https://github.com/kamran-nizamani/aether-ai-engineer/commit/d00af621796367e429bf9047587ef3198e8e5c43): Authored the offline issue-triage baseline and initial repository implementation.
- Scope: Deterministic baseline, not an LLM agent or an automated repair tool. No API keys or runtime dependencies required according to the repository; no independent execution was performed.
- Presentation: CLI source reviewed; no verified hosted demo or application screenshot is shown.

No live backend, model training, mobile rendering, or screenshot reproduction was independently exercised for these additions. The existing GitHub Pages workflow runs lint, type checking, automated tests, content checks, and the production build before deployment.
