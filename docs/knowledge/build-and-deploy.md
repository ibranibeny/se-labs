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
- `README.md` and the onboard-asset skill give the dev URL as port 3000, but `package.json` uses 3001. `README.md` also describes `.next/` output and `npm start`, while `next.config.mjs` sets a static export to `out/`.
- `.env.example` and `README.md` describe `NEXT_PUBLIC_GITHUB_OWNER` / `NEXT_PUBLIC_GITHUB_REPO`, but `deploy-gh-pages.yml` does not pass them to the build, so Pages uses the defaults in `src/components/SubmitForm.tsx`.
- `public/404.html` hard-codes `/se-labs/` and its comment mentions hash routing, although the app uses path routes under `src/app/`.
- `scripts/bootstrap.ps1` is not a project build script: it sets up a Windows VM for the Azure Arc lab.
- Install dependencies (`npm ci`) before running the index builder or tests; `scripts/build-index.mjs` imports `front-matter`.
- The generated index is committed; regenerate and include it when content metadata changes. The index tests also invoke the generator.
