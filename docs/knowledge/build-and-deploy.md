# Build and Deploy

Local commands, static export and GitHub Pages deployment.

## Key files
- `package.json`, `next.config.mjs`, `.github/workflows/deploy-gh-pages.yml`, `public/.nojekyll`, `.env.example`, `scripts/bootstrap.ps1`.

## How it works
- `npm run dev` serves port 3001. `npm run dev` and `npm run build` first regenerate `src/generated/catalog-index.json` through npm pre-hooks.
- `npm run test:index` runs `node --test scripts/build-index.test.mjs`; `npm run typecheck` runs `tsc --noEmit`.
- On pushes to `main` and manual dispatch, the Pages workflow uses Node 20, `npm ci` and `npm run build` with `DEPLOY_TARGET=gh-pages`, adds `out/.nojekyll`, uploads `out/` and deploys to GitHub Pages.

## Conventions and gotchas
- Without `DEPLOY_TARGET=gh-pages`, the `/se-labs` base path is not set.
- Pages deployments use the `pages` concurrency group without cancelling an in-progress deployment.
- The generated index is committed; regenerate and include it when content metadata changes. The index tests also invoke the generator.
- The dev port comes from `package.json` (3001). `README.md` and `.github/skills/onboard-asset/SKILL.md` still say 3000. `README.md` also describes build output as `.next/`, but `next.config.mjs` configures a static export to `out/`.
- `README.md` says to set `NEXT_PUBLIC_GITHUB_OWNER` and `NEXT_PUBLIC_GITHUB_REPO` as GitHub Variables, but `.github/workflows/deploy-gh-pages.yml` does not pass them to the build. Pages builds therefore use the defaults in `src/components/SubmitForm.tsx` unless the workflow is changed.
