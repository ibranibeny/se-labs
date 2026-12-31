# Build and Deploy

Local commands, static export and GitHub Pages deployment.

## Key files
- `package.json`, `next.config.mjs`, `.github/workflows/deploy-gh-pages.yml`, `public/.nojekyll`, `.env.example`.

## How it works
- `npm run dev` serves port 3001. `npm run dev` and `npm run build` first regenerate `src/generated/catalog-index.json` through npm pre-hooks.
- `npm run test:index` runs `node --test scripts/build-index.test.mjs`; `npm run typecheck` runs `tsc --noEmit`.
- On pushes to `main` and manual dispatch, the Pages workflow uses Node 20, `npm ci` and `npm run build` with `DEPLOY_TARGET=gh-pages`, adds `out/.nojekyll`, uploads `out/` and deploys to GitHub Pages.

## Conventions and gotchas
- `README.md` and the onboard-asset skill mention port 3000, but `package.json` runs the dev server on 3001. `next.config.mjs` exports to `out/`, although `README.md` describes the build output as `.next/`.
- The Pages workflow does not pass `NEXT_PUBLIC_GITHUB_OWNER` or `NEXT_PUBLIC_GITHUB_REPO` to the build, so setting GitHub Variables alone (as `README.md` suggests) has no effect there.
- `scripts/bootstrap.ps1` is not part of the portal build; it is an Azure Arc lab VM setup script.
- Without `DEPLOY_TARGET=gh-pages`, the `/se-labs` base path is not set.
- Pages deployments use the `pages` concurrency group without cancelling an in-progress deployment.
- The generated index is committed; regenerate and include it when content metadata changes. The index tests also invoke the generator.
