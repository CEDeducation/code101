# FabReady 5.0 migration verification — 2026-11-26

Source: FabReady-4.4.1-Node26-Build-Fix.zip. Target: Next.js App Router, Node 22.x. Direct dependencies pinned to Next 16.4.6, React/React DOM 19.3.1, Monaco 0.52.2, Pyodide 0.27.7, sql.js 1.12.0. The Next and React versions were selected from their published stable npm listings; no dependency installation or vulnerability audit could be performed here.

## Passed in this environment

- `npm run test:all` — exit 0 on Node v22.16.0. The inherited suite now directly exercises the new Next.js tutor route handlers with a mock provider; the Next configuration, health handler, disabled tutor and compatibility redirects pass direct tests. This is not an HTTP-server or framework build test.
- Structural checks for 39 modules, 158 lessons, 43 guides; simulated navigation and progress/backup regression checks.
- 22 SQL reference queries, 30 independent Python/JavaScript drill solutions and their failing starters, six beginner Python examples, 14 advanced Python reference solutions and their failing starters. All 72 references passed their local checks. The 12 JavaScript drill pairs also ran in actual Node worker threads.
- Workspace persistence, invalid backup handling, code cancellation, JS worker assertion checks and fixture-based asset packaging checks.
- Three starter kits: 10 tests passed.
- `tsc --allowJs --checkJs false --noCheck --jsx preserve --noEmit --noResolve app/page.jsx app/layout.jsx components/Academy.jsx app/diagnostics/page.jsx` — exit 0 with TypeScript 5.8.3. Syntax-only parsing, not full typing or Next compilation.
- Python browser test scripts compiled with `python -m py_compile`.
- Core curriculum files retained byte-for-byte from the source archive (see packaging comparison).

## Blocked / not verified

- `npm install --fetch-retries=0 --fetch-timeout=8000 --no-audit --no-fund` — exit 1, `EAI_AGAIN registry.npmjs.org`. No lockfile generated. First successful install should generate and commit one.
- `npm run build` — exit 1 at the deliberate required-runtime asset check, because the npm dependencies are unavailable. It did not reach `next build`.
- No real Next server, React hydration, visual browser, Monaco integration, browser Python/SQLite execution, Vercel deployment, remote AI provider call or dependency audit was verified in this turn.
- All textbook facts, all lines of code, accessibility, browser compatibility, security and performance have not been exhaustively independently audited. No zero-bug guarantee.

## Design decisions

The application shell, diagnostics and API are native Next.js/React. The large existing DOM-based learning engine is retained as a browser-only module to reduce regression risk, including hash routes and local storage. This is an incremental framework migration, not a complete React/TypeScript rewrite. No existing educational scope was intentionally removed. No cloud account system was added. Browser workers execute trusted learner code; not a hardened sandbox for hostile inputs. The remote tutor is disabled by default and access-code gating is not a substitute for multi-user authentication/rate limits.

## Release gate

On a network-enabled machine, install dependencies, run the full build, runtime and browser tests, audit dependencies, and deploy. The browser checks now use the actual Next production server or an explicit deployed URL, including the diagnostic page, HTTP routes, Monaco, JS/Python/SQL execution, and responsive layouts. A test script existing is not evidence it passed. See README for exact Vercel settings.

Packaging comparison: 15 original curriculum, worker, editor and stylesheet files compared byte-for-byte; all matched.
