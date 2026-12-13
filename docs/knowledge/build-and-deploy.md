# Build and Deploy

Commands, the generated index, and GitHub Pages deployment.

## Key files
- `package.json` – scripts; `next.config.mjs` – static export config.
- `scripts/build-index.mjs` – writes `src/generated/catalog-index.json` from front matter.
- `scripts/build-index.test.mjs` – `node:test` tests that run the builder and assert on the index.
- `.github/workflows/deploy-gh-pages.yml` – Pages deploy.

## Commands
- `npm run dev` (port 3001; `predev` rebuilds index), `npm run build` (`prebuild` rebuilds index, then `next build`), `npm run build:index`, `npm run typecheck`, `npm run test:index`, `npm start`.

## How it works
- `next.config.mjs` sets `output: 'export'` and `images.unoptimized`; output goes to `out/`.
- With `DEPLOY_TARGET=gh-pages`, `basePath`/`assetPrefix` become `/se-labs` (site at `https://ibranibeny.github.io/se-labs/`).
- The deploy workflow runs on push to `main` and manual dispatch: Node 20, `npm ci`, `npm run build` with `DEPLOY_TARGET=gh-pages`, `touch out/.nojekyll`, upload `out`, `actions/deploy-pages`.
- Index builder reads all `.md` in modules/labs, normalizes fields, sorts labs by `nav_order` and modules by `order`.

## Gotchas
- The committed `catalog-index.json` is regenerated on every dev/build; re-run `npm run build:index` after editing front matter.
- Don't add server-only Next features; the export would fail.
- `turbopack.root` is pinned to the repo dir to avoid wrong workspace inference.
