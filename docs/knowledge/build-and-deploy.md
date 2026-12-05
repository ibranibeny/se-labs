# Build and Deploy

How to run, test, build and publish the portal to GitHub Pages.

## Key files

- `package.json` — scripts.
- `scripts/build-index.mjs` — index generator; `scripts/build-index.test.mjs` — Node test runner tests.
- `next.config.mjs` — static export and Pages base path.
- `.github/workflows/deploy-gh-pages.yml` — deployment.
- `scripts/bootstrap.ps1` — PowerShell bootstrap helper.

## Commands

- `npm run dev` (port 3001; `predev` regenerates the index)
- `npm run build` (`prebuild` regenerates the index; outputs static site to `out/`)
- `npm run build:index` — regenerate `src/generated/catalog-index.json` only
- `npm run test:index` — `node --test scripts/build-index.test.mjs`
- `npm run typecheck` — `tsc --noEmit`
- `npm start` — `next start`

## Deployment

- Triggers on push to `main` and manual dispatch. Node 20, `npm ci`, `npm run build` with `DEPLOY_TARGET=gh-pages`.
- That env var sets `basePath`/`assetPrefix` to `/se-labs`; site lives at https://ibranibeny.github.io/se-labs/.
- Then `touch out/.nojekyll`, upload `out/` via `actions/upload-pages-artifact`, deploy with `actions/deploy-pages`. Concurrency group `pages` (no cancel).

## Gotchas

- `src/generated/catalog-index.json` is committed; regenerate it after content changes.
- Internal links must work with a basePath (use Next `Link`, not hard-coded absolute paths).
- `.gitignore` still contains legacy Jekyll entries; `out/`, `.next/`, `node_modules/` are ignored.
