# Build, test and deploy

Local commands and the GitHub Pages deployment pipeline.

## Key files
- `package.json` scripts; `.github/workflows/deploy-gh-pages.yml`; `next.config.mjs`; `tsconfig.json`.

## Commands
- `npm install`; `npm run dev` (index build first, serves on port 3001); `npm run build` (index build, then static export to `out/`); `npm start`.
- `npm run typecheck` (`tsc --noEmit`); `npm run build:index`; `npm run test:index` (Node test runner on `scripts/build-index.test.mjs`).

## Deploy
- Workflow "Deploy to GitHub Pages" runs on push to `main` and manual dispatch: Node 20, `npm ci`, `npm run build` with `DEPLOY_TARGET=gh-pages`, `touch out/.nojekyll`, upload `out/` as Pages artifact, `actions/deploy-pages`. Concurrency group `pages` does not cancel in-progress runs.
- Live site: https://ibranibeny.github.io/se-labs/ (Pages source = GitHub Actions).

## Gotchas
- README's "dev on localhost:3000" differs from the script (`next dev -p 3001`); trust `package.json`.
- Static export: no server-only runtime features.
- `scripts/bootstrap.ps1` exists for environment bootstrap (PowerShell).
