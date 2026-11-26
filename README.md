# FabReady 5.0 — Next.js App Router edition

The complete FabReady 4.4.1 learning engine migrated to a Next.js application. Retains 39 modules, 158 lessons, 43 software guides, 72 executable coding exercises, 19 extension guides, 15 project briefs, 12 interview cases and 6 career tracks. The career goal remains Kaohsiung employment above NT$100,000 in fixed monthly base pay; no course can guarantee hiring or pay.

## Start here (Windows, macOS or Linux)

1. Install **Node.js 22 LTS** and Git. Open this folder (the one with `package.json`) in VS Code.
2. In the terminal, run `node -v` and confirm `v22.*`.
3. Run `npm install`. This creates `package-lock.json`; commit it with the project. The package pins direct dependency versions; a lockfile could not be generated in the authoring environment because npm DNS access was blocked.
4. Run `npm run dev` and visit `http://localhost:3000`. This copies the actual Monaco, Pyodide and SQLite assets before starting Next.js.
5. For a production check, stop the dev server, run `npm run build`, then `npm start`. Open the home page and `/diagnostics`. All five diagnostics should pass; see the full browser test below.

## Vercel deployment (IMPORTANT: replaces the old static build)

Use a **new, empty GitHub repository** or replace the old project files completely, not just copy a new `app/` folder on top. Preserve a backup first, especially of personal progress. Upload the contents of this folder, not its enclosing directory. Do not upload `node_modules`, `.next`, generated `public/vendor`, or any `.env.local` file.

Vercel → New Project → import the repository. In Build and Deployment settings use:

| Setting | Value |
|---|---|
| Framework Preset | Next.js |
| Root Directory | Repository root (contains package.json and app/) |
| Node.js Version | 22.x |
| Install Command | npm install (default/override as configured) |
| Build Command | npm run build |
| Output Directory | **Default / override OFF** (not public) |
| Development Command | Default / override OFF |

The `vercel.json` has framework `nextjs`, the appropriate build command, and security response headers. There is no static outputDirectory or legacy standalone API function. The build first copies local runtime assets, checks curriculum/source structure, then runs `next build`. It intentionally fails if dependencies are missing. Node.js 22 is pinned in `package.json` and `.nvmrc`; no obsolete experimental CLI flag is passed.

If reusing an old Vercel project, remove the old `public` output override and set the framework to Next.js. Redeploy without the old build cache if needed. The build log must show `next build`; after deployment `/api/health` should return `{"status":"ok","version":"5.0.0","framework":"nextjs"}`. That is a liveness check, not proof that all features work. Open `/diagnostics` and run checks, then manually try lessons, quizzes, coding exercises and Developer Studio. `/diagnostics.html` redirects to the new route.

## AI tutor (optional)

For a private personal deployment, set server environment variables in Vercel or copy `.env.example` to `.env.local` for local development:

- `OPENAI_API_KEY` — never use a `NEXT_PUBLIC_` prefix.
- `ENABLE_AI_TUTOR=1` — defaults to disabled.
- `TUTOR_ACCESS_CODE` — long random private secret; enter it in the lesson tutor field.
- `OPENAI_MODEL` — optional, defaults to `gpt-4.1-mini`.

Redeploy after changing variables. The local lesson coach remains available without a key. The tutor has a size limit, secret check, request timeout and no-store response; it is not a public multi-user authentication or rate-limiting system. Keep the remote tutor disabled on a public deployment until proper authentication, quotas and durable rate limiting are implemented. Do not paste secrets or employer-confidential information into labs or the tutor. Browser code execution is intended for your own trusted learning code; workers are not a hardened isolation boundary against arbitrary hostile code. Client-side exams are learning aids, not tamper-proof certifications.

## How the migration works

```
app/layout.jsx             Next.js root layout + metadata + global styling
app/page.jsx               Next.js home route
components/Academy.jsx      Client React shell with loading/error recovery
app/diagnostics/page.jsx   Native React diagnostics page
app/api/tutor/route.js     Next.js POST/GET handler
app/api/health/route.js    Next.js liveness handler
lib/tutor.js               Server-only-by-import tutor implementation
lib/diagnostics.js         Browser diagnostic test logic
public/src/                Preserved learning engine, curriculum, editor, workers and CSS
public/vendor/             Generated local runtime files; not committed
scripts/                   Build preparation and regression checks
starter-kits/              Three local project starter kits
```

This is an incremental migration: the application is actually served and built by Next.js, and the shell, diagnostics and API are native Next.js/React. The large existing browser-only learning engine still owns its DOM subtree and hash navigation (`/#book`, `/#lesson/zero-1`, `/#workspace`, `/#coding`, etc.). It is loaded after React hydration; this avoids a risky wholesale rewrite of the learning features and keeps old bookmark URLs and storage keys. This is not a full React/TypeScript rewrite of all individual lesson components. It uses JavaScript/JSX. There is no Supabase integration or account synchronization; data remains browser-local. Back up progress and workspace separately using their built-in export controls. Keeping the same domain should retain storage; a new domain needs manual import.

## Tests and release gates

- `npm test`: source, course structure, simulated navigation, editor and storage regression, worker-thread and tutor mocks, Next route and configuration checks. No paid AI request.
- `npm run test:all`: adds all 72 coding reference checks and three starter kits. Requires Python 3 and `pip install -r starter-kits/fastapi-service/requirements.txt`. On Windows use `py -3 scripts/check_all_labs.py` and `py -3 scripts/check_starters.py` if `python3` isn't installed.
- `npm run build`: mandatory full Next production build. Requires npm access and all runtime dependencies.
- `npm run test:runtimes`: real installed Python and SQLite WASM in Node, asset existence checks.
- `npm audit --audit-level=high`: dependency security check (requires npm access; review any findings).
- `pip install playwright` and `python -m playwright install chromium`, then `npm run test:browser`: real Next production server browser check after build. On Windows run `py -3 scripts/check_browser.py` and `py -3 scripts/check_studio.py` if needed. Tests require Monaco, Python, SQL, diagnostics, Next HTTP API, responsive UI and persistence to work. Set `FABREADY_TEST_URL=https://your-deployment.vercel.app` to test the deployed website instead. Use a public preview or your own authenticated environment; deployment protection may block the automated checks.

A GitHub Actions workflow runs the full gates on push and pull request. To make them a deployment requirement, configure protected branches/required checks on GitHub. A workflow existing does not prove it passed. Never deploy untrusted learner code on the server. No feature is labeled fully production-verified solely because its local tests passed.

## Learning material

- `ZERO_TO_PRO_ROADMAP.md`: 96-week path.
- `PROFESSIONAL_SKILL_MATRIX.md`, `CAPSTONE_SPECIFICATIONS.md`: skills and deliverables.
- `DEVELOPER_STUDIO.md`: editor and extensions reference (older deployment instructions, if any, are superseded by this README).
- `docs/previous/`: archived release notes and QA reports. Their static deployment commands are historical.
- `VERIFICATION_5.md`: current verification status and limitations.
