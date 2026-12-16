# Build and deploy

Local commands, tests, and the GitHub Pages deployment.

## Key files
- `package.json` scripts; `next.config.mjs`; `.github/workflows/deploy-gh-pages.yml`; `public/.nojekyll`, `public/404.html`.
- `scripts/build-index.mjs`, `scripts/build-index.test.mjs`; `scripts/bootstrap.ps1` (PowerShell helper).

## Commands
- `npm run dev` — runs `predev` (index build) then `next dev -p 3001` (port 3001).
- `npm run build` — `prebuild` (index) then `next build` → static `out/`.
- `npm run build:index` — regenerate `src/generated/catalog-index.json`.
- `npm run test:index` — `node --test scripts/build-index.test.mjs`.
- `npm run typecheck` — `tsc --noEmit`.
- `npm start` — `next start`.

## Deployment
- Workflow "Deploy to GitHub Pages" runs on push to `main` and manual dispatch: Node 20, `npm ci`, `npm run build` with `DEPLOY_TARGET=gh-pages`, `touch out/.nojekyll`, upload `out/`, then `actions/deploy-pages`.
- Live site: https://ibranibeny.github.io/se-labs/. Pages source must be GitHub Actions.

## Gotchas
- `README.md` and the onboard-asset skill mention port 3000, but the `dev` script uses 3001; the script wins.
- Without `DEPLOY_TARGET=gh-pages`, no `/se-labs` base path is applied (local builds serve from root).
- Concurrency group `pages` does not cancel in-progress deploys.
