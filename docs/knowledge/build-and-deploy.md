# Build and Deploy

Local commands, static export and GitHub Pages deployment.

## Key files
- `package.json`, `next.config.mjs`, `.github/workflows/deploy-gh-pages.yml`, `public/.nojekyll`, `.env.example`.

## How it works
- `npm run dev` serves port 3001. `npm run dev` and `npm run build` first regenerate `src/generated/catalog-index.json` through npm pre-hooks.
- `npm run test:index` runs `node --test scripts/build-index.test.mjs`; `npm run typecheck` runs `tsc --noEmit`.
- On pushes to `main` and manual dispatch, the Pages workflow uses Node 20, `npm ci` and `npm run build` with `DEPLOY_TARGET=gh-pages`, adds `out/.nojekyll`, uploads `out/` and deploys to GitHub Pages.

## Conventions and gotchas
- Without `DEPLOY_TARGET=gh-pages`, the `/se-labs` base path is not set.
- Pages deployments use the `pages` concurrency group without cancelling an in-progress deployment.
- The generated index is committed; regenerate and include it when content metadata changes. The index tests also invoke the generator.
- `README.md` and `.github/skills/onboard-asset/SKILL.md` give the dev URL as port 3000; `package.json` sets 3001.
- `npm run build` writes the static site to `out/` (`output: 'export'` in `next.config.mjs`), although `README.md` mentions `.next/`.
