# Build and Deploy

How to run, build, test, and publish the portal to GitHub Pages.

## Key files

- `package.json` — npm scripts.
- `next.config.mjs` — static export and Pages base path.
- `.github/workflows/deploy-gh-pages.yml` — deployment workflow.
- `public/404.html`, `public/.nojekyll` — Pages support files.
- `.env.example` — public Submit-form settings.

## Commands

- `npm run dev` — Next dev server on port 3001 (`predev` regenerates the index).
- `npm run build` — static export to `out/` (`prebuild` regenerates the index).
- `npm run build:index` — regenerate `src/generated/catalog-index.json` only.
- `npm run test:index` — `node --test scripts/build-index.test.mjs`.
- `npm run typecheck` — `tsc --noEmit`.

## Deployment

`deploy-gh-pages.yml` runs on push to `main` and manual dispatch: Node 20, `npm ci`, `npm run build` with `DEPLOY_TARGET=gh-pages`, `touch out/.nojekyll`, upload `out/`, then `actions/deploy-pages`. Concurrency group `pages` does not cancel in-progress deploys.

When `DEPLOY_TARGET=gh-pages`, `next.config.mjs` sets `basePath` `/se-labs` and `assetPrefix` `/se-labs/`; the site is served at `https://ibranibeny.github.io/se-labs/`. Local dev serves from the root.

## Environment

`NEXT_PUBLIC_GITHUB_OWNER` / `NEXT_PUBLIC_GITHUB_REPO` (read in `src/components/SubmitForm.tsx`) default to `ibranibeny` / `se-labs`. They are public; no secrets are used by the app.

## Gotchas

- Do not add server-only features (route handlers, middleware, server actions); `output: 'export'` cannot serve them.
- `public/404.html` redirects to `/se-labs/` and its comment mentions hash routing, which is outdated — the app uses path routing.
- The index regenerates on every dev/build, so committed `catalog-index.json` changes whenever content changes; commit it with content edits.
- `.gitignore` still contains legacy Jekyll entries; ignore them.
