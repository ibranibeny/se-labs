# Build and Deploy

Local commands, tests, and the GitHub Pages static-export deployment.

## Key files

- `package.json` — scripts.
- `next.config.mjs` — static export and Pages base path.
- `.github/workflows/deploy-gh-pages.yml` — deploy pipeline.
- `scripts/build-index.mjs`, `scripts/build-index.test.mjs`.
- `scripts/bootstrap.ps1` — PowerShell helper script (not referenced by npm scripts).

## Commands

- `npm run dev` — runs `predev` (index build) then `next dev -p 3001`.
- `npm run build` — `prebuild` (index) then `next build` → static export in `out/`.
- `npm start` — `next start`.
- `npm run typecheck` — `tsc --noEmit`.
- `npm run build:index` — regenerate `src/generated/catalog-index.json`.
- `npm run test:index` — `node --test scripts/build-index.test.mjs` (runs the builder, asserts module entries and derived levels).

## Deployment

- Trigger: push to `main` or manual dispatch.
- Job `build`: Node 20, `npm ci`, `npm run build` with `DEPLOY_TARGET=gh-pages`, `touch out/.nojekyll`, upload `out` as the Pages artifact.
- Job `deploy`: `actions/deploy-pages@v4` into the `github-pages` environment. Concurrency group `pages` (no cancel).
- Live at https://ibranibeny.github.io/se-labs/. `basePath`/`assetPrefix` = `/se-labs` only for this build.

## Conventions

- Run `npm run build:index` and commit the regenerated index with content changes.
- No secrets are needed; the only config is public `NEXT_PUBLIC_*` vars.

## Gotchas

- Because of `output: 'export'`, features requiring a server runtime (route handlers, server actions, middleware, dynamic params not in `generateStaticParams`) will fail the build.
- Links/assets must respect `basePath`; use `next/link` rather than raw `<a href="/…">` for internal routes.
- No lint script and no CI job running tests or typecheck exists; the deploy workflow only builds.
