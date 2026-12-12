# Build and Deploy

Commands, tests and the GitHub Pages deployment pipeline.

## Key files

- `package.json` — scripts.
- `.github/workflows/deploy-gh-pages.yml` — build + deploy.
- `next.config.mjs` — static export and base path.
- `scripts/build-index.mjs`, `scripts/build-index.test.mjs` — index builder and tests.
- `public/.nojekyll`, `public/404.html` — Pages support files.
- `scripts/bootstrap.ps1` — PowerShell bootstrap helper.

## Commands

- `npm run dev` (port 3001; `predev` regenerates the index), `npm run build` (`prebuild` regenerates the index, output in `out/`), `npm start`.
- `npm run typecheck` — `tsc --noEmit`.
- `npm run build:index` — regenerate `src/generated/catalog-index.json` only.
- `npm run test:index` — `node --test scripts/build-index.test.mjs`; runs the builder and asserts on specific modules in the generated index.

## Deployment

- Triggers: push to `main` and manual dispatch. Node 20, `npm ci`, `npm run build` with `DEPLOY_TARGET=gh-pages`, `touch out/.nojekyll`, upload `out/` as Pages artifact, then `actions/deploy-pages@v4` in a separate `deploy` job (environment `github-pages`).
- Concurrency group `pages` with `cancel-in-progress: false`.
- Live site: https://ibranibeny.github.io/se-labs/ (served under `/se-labs`).

## Submit flow config

`.env.example` defines `NEXT_PUBLIC_GITHUB_OWNER` / `NEXT_PUBLIC_GITHUB_REPO` (defaults `ibranibeny`/`se-labs`); set as GitHub Variables for the build. They are public values only; no secrets are used.

## Gotchas

- The site is a pure static export: do not add server-only features (route handlers, middleware, server actions).
- Without `DEPLOY_TARGET=gh-pages`, no base path is applied, so local builds serve from the root.
- There is no lint script in `package.json`.
