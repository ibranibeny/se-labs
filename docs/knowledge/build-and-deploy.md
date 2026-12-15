# Build and Deploy

Local commands, static export, and GitHub Pages deployment.

## Key files
- `package.json`, `next.config.mjs`, `.github/workflows/deploy-gh-pages.yml`, `public/404.html`, `public/.nojekyll`, `.env.example`, `scripts/bootstrap.ps1`.

## How it works
- `npm run dev` (port 3001) and `npm run build` first regenerate `src/generated/catalog-index.json` through npm pre-hooks.
- `npm run test:index` runs `node --test scripts/build-index.test.mjs`; `npm run typecheck` runs `tsc --noEmit`.
- Deploy workflow runs on push to `main` and manual dispatch: Node 20, `npm ci`, `npm run build` with `DEPLOY_TARGET=gh-pages`, touches `out/.nojekyll`, uploads `out`, deploys to Pages at https://ibranibeny.github.io/se-labs/.

## Gotchas
- Without `DEPLOY_TARGET=gh-pages` there is no `/se-labs` base path.
- Pages deploys are serialized (`concurrency: pages`, no cancel).
- Running tests/build modifies the generated index; commit it with content changes.
