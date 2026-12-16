# Build and Deploy

Local commands, tests and the GitHub Pages deployment of the static site.

## Key files

- `package.json` — scripts.
- `next.config.mjs` — static export and Pages `basePath`.
- `.github/workflows/deploy-gh-pages.yml` — deploy workflow.
- `scripts/build-index.test.mjs` — index tests.
- `.env.example` — public settings for the submit flow.
- `public/.nojekyll`, `public/404.html` — Pages helpers.

## Commands

| Command | Effect |
|---|---|
| `npm run dev` | `predev` builds index, then `next dev -p 3001` |
| `npm run build` | `prebuild` builds index, then `next build` (outputs `out/`) |
| `npm run build:index` | regenerate `src/generated/catalog-index.json` |
| `npm run test:index` | `node --test scripts/build-index.test.mjs` |
| `npm run typecheck` | `tsc --noEmit` |
| `npm start` | `next start` |

Note: README says dev is on port 3000, but `package.json` uses 3001.

## Deployment

- `deploy-gh-pages.yml` runs on push to `main` and manual dispatch: Node 20, `npm ci`, `npm run build` with `DEPLOY_TARGET=gh-pages`, `touch out/.nojekyll`, upload `out/`, deploy with `actions/deploy-pages@v4`.
- With `DEPLOY_TARGET=gh-pages`, `basePath` is `/se-labs` and `assetPrefix` `/se-labs/`. Site: https://ibranibeny.github.io/se-labs/.
- Concurrency group `pages` does not cancel in-progress deploys.

## Tests

`scripts/build-index.test.mjs` runs the index builder, reads the generated JSON and asserts specific modules (title, `assetType`, `durationTotal`, `externalUrl`, `draft`, derived `levels`). Because it executes the builder, it rewrites the generated index.

## Gotchas

- There is no lint script and no CI check besides deploy; run `typecheck` and `test:index` yourself.
- Any new route needs to be statically exportable (see `architecture.md`).
- `.gitignore` still lists legacy Jekyll paths; `.next/`, `out/`, `.env*` are ignored.
