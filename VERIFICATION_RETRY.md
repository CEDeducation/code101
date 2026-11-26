# FabReady 5.0 — Production verification retry
Date: 2026-11-26. Node v22.16.0; npm 10.9.2.
Source: FabReady-5-NextJS-Vercel.zip (exact archive reopened).

## Results
| Check | Exit | Evidence / scope |
|---|---:|---|
| npm install --fetch-retries=0 --fetch-timeout=8000 --no-audit --no-fund | 1 | EAI_AGAIN registry.npmjs.org; dependencies not installed. |
| npm run build | 1 | Missing Monaco/Pyodide/SQLite assets; next build never ran. |
| npm run test:all | 0 | Local structural, simulated interface, worker, exercise and starter project regression tests passed. |
| npm audit --audit-level=low --json | 1 | ENOLOCK; no dependency lockfile. No vulnerability verdict. |
| npm run test:browser | 1 | Next production server exited before browser navigation. No hydration or visual verification. |
| npm run test:runtimes | 1 | ERR_MODULE_NOT_FOUND: pyodide. No installed WASM integration verdict. |
| Live Vercel deployment | N/A | No accessible deployment URL or connected project. |
| Updated Python browser scripts syntax | 0 | py_compile passed. |
| Updated GitHub workflow YAML syntax | 0 | Both files parsed with PyYAML; workflow execution remains unverified. |

## QA-only changes
- Capture uncaught page errors, browser console errors and hydration-related warnings in both browser suites.
- Fail CI on known vulnerabilities at low severity or higher (formerly high or higher).
- Use npm ci when a lockfile exists, otherwise npm install. Commit the first successfully generated lockfile.
- New manually triggered GitHub Actions workflow: FabReady deployed browser verification. Supply the public HTTPS deployment URL. A protected preview needs access configuration before this can work.
- No application or curriculum changes. This is a QA patch, not a new fully verified application.

## Release procedure
1. On a network-enabled runner: npm install; commit package-lock.json. Subsequent installs: npm ci.
2. Run the quality checks workflow and require a green result before promoting a preview deployment.
3. Deploy using Next.js framework preset, Node 22.x, default output directory (no public override).
4. Run the deployed browser verification workflow against the actual Vercel URL. It checks health endpoint, editor and runtime exercises, persistence, console errors, and three viewport widths.
5. Manually inspect visual layout and accessibility; test remote AI tutor with server-side configuration if enabled. For a public paid tutor, implement authentication and durable rate limiting rather than relying solely on a shared code.

No production readiness certification is granted. A green workflow does not guarantee every line is flawless, all content is factually correct, or that no vulnerabilities exist.

## Raw command outputs

### install
```text
npm error code EAI_AGAIN
npm error syscall getaddrinfo
npm error errno EAI_AGAIN
npm error request to https://registry.npmjs.org/monaco-editor failed, reason: getaddrinfo EAI_AGAIN registry.npmjs.org
npm error A complete log of this run can be found in: /home/oai/.npm/_logs/2026-11-26T05_30_39_433Z-debug-0.log

```

### build
```text

> fabready-professional-ai-academy@5.0.0 build
> node scripts/prepare-editor.mjs && node scripts/check.mjs && next build

Required full-build assets missing: node_modules/monaco-editor/min/vs/loader.js, node_modules/monaco-editor/min/vs/editor/editor.main.js, node_modules/monaco-editor/LICENSE, node_modules/pyodide/pyodide.js, node_modules/pyodide/pyodide.asm.js, node_modules/pyodide/pyodide.asm.wasm, node_modules/pyodide/python_stdlib.zip, node_modules/pyodide/pyodide-lock.json, node_modules/sql.js/dist/sql-wasm.js, node_modules/sql.js/dist/sql-wasm.wasm. Run npm install. For textbook/basic-editor-only checks use npm run build:core.

```

### audit
```text
npm error code ENOLOCK
npm error audit This command requires an existing lockfile.
npm error audit Try creating one first with: npm i --package-lock-only
npm error audit Original error: loadVirtual requires existing shrinkwrap file
{
  "error": {
    "code": "ENOLOCK",
    "summary": "This command requires an existing lockfile.",
    "detail": "Try creating one first with: npm i --package-lock-only\nOriginal error: loadVirtual requires existing shrinkwrap file"
  }
}
npm error A complete log of this run can be found in: /home/oai/.npm/_logs/2026-11-26T05_31_03_826Z-debug-0.log

```

### browser
```text

> fabready-professional-ai-academy@5.0.0 test:browser
> python3 scripts/check_browser.py && python3 scripts/check_studio.py

Traceback (most recent call last):
  File "/tmp/fabverify/scripts/check_browser.py", line 15, in <module>
    if server.poll() is not None: raise RuntimeError('Next production server exited; run npm run build first')
                                  ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
RuntimeError: Next production server exited; run npm run build first

```

### runtime
```text

> fabready-professional-ai-academy@5.0.0 test:runtimes
> node scripts/check_runtime_assets.mjs

node:internal/modules/package_json_reader:256
  throw new ERR_MODULE_NOT_FOUND(packageName, fileURLToPath(base), null);
        ^

Error [ERR_MODULE_NOT_FOUND]: Cannot find package 'pyodide' imported from /tmp/fabverify/scripts/check_runtime_assets.mjs
    at Object.getPackageJSONURL (node:internal/modules/package_json_reader:256:9)
    at packageResolve (node:internal/modules/esm/resolve:768:81)
    at moduleResolve (node:internal/modules/esm/resolve:854:18)
    at defaultResolve (node:internal/modules/esm/resolve:984:11)
    at ModuleLoader.defaultResolve (node:internal/modules/esm/loader:780:12)
    at #cachedDefaultResolve (node:internal/modules/esm/loader:704:25)
    at ModuleLoader.resolve (node:internal/modules/esm/loader:687:38)
    at ModuleLoader.getModuleJobForImport (node:internal/modules/esm/loader:305:38)
    at ModuleJob._link (node:internal/modules/esm/module_job:137:49) {
  code: 'ERR_MODULE_NOT_FOUND'
}

Node.js v22.16.0

```

### tests
```text

> fabready-professional-ai-academy@5.0.0 test:all
> npm test && python3 scripts/check_all_labs.py && python3 scripts/check_starters.py


> fabready-professional-ai-academy@5.0.0 test
> node scripts/check.mjs && node scripts/smoke.mjs && node scripts/check_studio.mjs && node scripts/regression.mjs && node scripts/audit-4.2.mjs && node scripts/audit-4.3.mjs && node scripts/audit-4.4.mjs && node scripts/check-next.mjs

PASS: 39 modules, 158 lessons, 43 guides, quiz integrity, script syntax, and static assets.
PASS: 158 reader pages, 43 guides, major views, quiz, progress persistence and tutor fallback.
PASS: duplicate hashchange render prevention and history navigation.
PASS: Studio render, real JS runner pass/error/assertions in VM, file/test persistence, extension config.
PASS: cancellation, stale callback rejection, validated backup restore, invalid backup rejection, ordered SQL grading, single-query policy.
PASS: early-return rejection, completed assertions, bounded output, tutor disabled/auth/validation/provider paths (mock provider).
PASS: 12 actual JavaScript worker reference/starter pairs in VM, malformed draft rejection, worker-send error recovery.
Prepared local Monaco, Pyodide and SQLite WASM assets.
PASS: packaging fixtures and missing-asset paths, 12 JS worker thread challenge pairs, infinite-loop cancellation, local runtime paths, no remote fonts.
PASS: Next.js configuration, route exports, health and disabled tutor handlers, compatibility redirects, no conflicting static entrypoint. Does not replace next build.
PASS: 22 SQL reference queries and missing-record fixtures
PASS: 30 drill solutions and 30 failing starters
PASS: 6 beginner Python examples
ALL ASSERTIONS PASSED
ALL ASSERTIONS PASSED
ALL ASSERTIONS PASSED
ALL ASSERTIONS PASSED
ALL ASSERTIONS PASSED
ALL ASSERTIONS PASSED
ALL ASSERTIONS PASSED
ALL ASSERTIONS PASSED
ALL ASSERTIONS PASSED
ALL ASSERTIONS PASSED
ALL ASSERTIONS PASSED
ALL ASSERTIONS PASSED
ALL ASSERTIONS PASSED
ALL ASSERTIONS PASSED
PASS: 14 advanced Python reference solutions and failing starters
test_grouping (test_yield_analysis.YieldTests.test_grouping) ... ok
test_invalid_and_empty (test_yield_analysis.YieldTests.test_invalid_and_empty) ... ok
test_weighted_not_unweighted (test_yield_analysis.YieldTests.test_weighted_not_unweighted) ... ok

----------------------------------------------------------------------
Ran 3 tests in 0.000s

OK
test_abstention (test_retriever.RetrievalTests.test_abstention) ... ok
test_citations (test_retriever.RetrievalTests.test_citations) ... ok
test_team_isolation (test_retriever.RetrievalTests.test_team_isolation) ... ok

----------------------------------------------------------------------
Ran 3 tests in 0.000s

OK
....                                                                     [100%]
4 passed in 0.23s
PASS: starter-kit checks completed

```
