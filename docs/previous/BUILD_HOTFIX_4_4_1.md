# FabReady 4.4.1 — Vercel build hotfix

## What caused the screenshot error

The build ran `node scripts/prepare-editor.mjs && node scripts/check.mjs`.
The asset preparation step succeeded. The syntax checker then launched Node with
`--experimental-default-type=module`. The Vercel build image reported Node.js
v26.13.1 and rejected that CLI option, so the checker stopped before it could
validate the application files.

This was a build-script compatibility bug, not a syntax error in
`public/src/app.js`.

## What changed

- Removed the unsupported experimental flag.
- The root `package.json` already contains `"type": "module"`, which tells Node
to parse `.js` files as ES modules.
- The checker now invokes the same Node executable as the build (`process.execPath`).
- Improved diagnostics if the Node process cannot start or a file has a real syntax error.
- Updated the package version to 4.4.1.

## Deploy

1. Replace the old repository contents with the contents of this ZIP's
   `FabReady-Developer-Studio` directory, or replace `scripts/check.mjs` and
   `package.json` with the patched versions.
2. Commit and push to GitHub.
3. In Vercel, redeploy the latest commit. Keep the configured build command
   `npm run build`.
4. The `Unknown env config "cache-dir"` line in the screenshot is an npm
   warning, not the failure that stopped this build. It can be investigated
   separately if it persists; the fatal error was the unsupported Node flag.

## Important architecture note

This 4.4 package is a static JavaScript application with a Vercel serverless
`tutor` function. It is Vercel-compatible, but it is not a native Next.js App
Router project. A native Next.js conversion requires an `app/` directory,
React components, Next.js dependencies, and Next.js route handlers. Do not
label this package as a Next.js application without that conversion.
