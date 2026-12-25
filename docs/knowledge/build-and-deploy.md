# Build and Deploy

Local commands, static export and GitHub Pages deployment.

## Key files
- `package.json`, `next.config.mjs`, `.github/workflows/deploy-gh-pages.yml`, `public/.nojekyll`, `public/404.html`, `.env.example`.
- `scripts/bootstrap.ps1` — Azure Arc lab VM setup; not part of the site build.

## How it works
- `npm run dev` serves port 3001. `npm run dev` and `npm run build` first regenerate `src/generated/catalog-index.json` through npm pre-hooks.
- `npm run test:index` runs `node --test scripts/build-index.test.mjs`; `npm run typecheck` runs `tsc --noEmit`.
- On pushes to `main` and manual dispatch, the Pages workflow uses Node 20, `npm ci` and `npm run build` with `DEPLOY_TARGET=gh-pages`, adds `out/.nojekyll`, uploads `out/` and deploys to GitHub Pages.

## Conventions and gotchas
- Without `DEPLOY_TARGET=gh-pages`, the `/se-labs` base path is not set.
- Pages deployments use the `pages` concurrency group without cancelling an in-progress deployment.
- The generated index is committed; regenerate and include it when content metadata changes. The index tests also invoke the generator, so they need installed dependencies and can rewrite the index.
- The Pages workflow runs neither `test:index` nor `typecheck`; run them locally.
- The workflow does not pass the `NEXT_PUBLIC_GITHUB_*` variables to the build, so Pages uses the code defaults.
- `README.md` gives port 3000 and describes `.next/` and `npm start`; `package.json` uses port 3001 for dev and `next.config.mjs` exports to `out/`.
- The comment in `public/404.html` mentions hash routing, but the app uses App Router paths; the script redirects to `/se-labs/`.
