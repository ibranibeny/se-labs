# Build and Deploy

Local commands, static export and GitHub Pages deployment.

## Key files
- `package.json`, `next.config.mjs`, `.github/workflows/deploy-gh-pages.yml`, `public/.nojekyll`, `.env.example`.
- `scripts/bootstrap.ps1` is an Azure Arc lab VM script, not part of the portal build.

## How it works
- `npm run dev` serves port 3001. `npm run dev` and `npm run build` first regenerate `src/generated/catalog-index.json` through npm pre-hooks.
- `npm run test:index` runs `node --test scripts/build-index.test.mjs`; `npm run typecheck` runs `tsc --noEmit`.
- On pushes to `main` and manual dispatch, the Pages workflow uses Node 20, `npm ci` and `npm run build` with `DEPLOY_TARGET=gh-pages`, adds `out/.nojekyll`, uploads `out/` and deploys to GitHub Pages.

## Conventions and gotchas
- Without `DEPLOY_TARGET=gh-pages`, the `/se-labs` base path is not set.
- `README.md` and the onboard-asset skill mention dev port 3000; `package.json` sets 3001.
- `output: 'export'` writes the site to `out/`, although `README.md` describes `.next/` and `npm start` for production.
- The Pages workflow runs on `main` pushes and manual dispatch only, and does not run `typecheck` or `test:index`; run them locally before merging.
- The workflow does not pass `NEXT_PUBLIC_GITHUB_OWNER` or `NEXT_PUBLIC_GITHUB_REPO` to the build, so GitHub Variables alone have no effect; `src/components/SubmitForm.tsx` falls back to its defaults.
- `public/404.html` redirects unknown paths to `/se-labs/`. Its comment mentions hash routing, but the app uses path routes.
- Pages deployments use the `pages` concurrency group without cancelling an in-progress deployment.
- The generated index is committed; regenerate and include it when content metadata changes. The index tests also invoke the generator.
