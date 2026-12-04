# Build and Deploy

Commands, index generation and GitHub Pages deployment.

## Key files

- `package.json` scripts: `dev` (port 3001), `build`, `start`, `typecheck` (`tsc --noEmit`), `build:index`, `test:index` (`node --test scripts/build-index.test.mjs`). `predev`/`prebuild` run `node scripts/build-index.mjs`.
- `scripts/build-index.mjs` — reads `src/content/{modules,labs}/*.md` with `front-matter`, writes `src/generated/catalog-index.json` (`{ modules, labs }`; labs sorted by `nav_order`, modules by `order`; each module carries `labSlugs` and derived `levels`).
- `scripts/build-index.test.mjs` — tests for the builder.
- `scripts/bootstrap.ps1` — PowerShell helper script.
- `.github/workflows/deploy-gh-pages.yml` — on push to `main` / manual: Node 20, `npm ci`, `npm run build` with `DEPLOY_TARGET=gh-pages`, adds `out/.nojekyll`, uploads and deploys to GitHub Pages (https://ibranibeny.github.io/se-labs/).

## Conventions

- Run `npm run typecheck` and `npm run test:index` for code changes; `npm run build` verifies the static export.

## Gotchas

- Without `DEPLOY_TARGET=gh-pages` there is no `/se-labs` base path.
- Commit the regenerated `catalog-index.json` alongside content changes.
