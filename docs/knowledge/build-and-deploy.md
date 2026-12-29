# Build and Deploy

Local commands, static export and GitHub Pages deployment.

## Key files
- `package.json`, `next.config.mjs`, `.github/workflows/deploy-gh-pages.yml`, `public/.nojekyll`, `public/404.html`, `.env.example`.

## How it works
- `npm run dev` serves port 3001. `npm run dev` and `npm run build` first regenerate `src/generated/catalog-index.json` through npm pre-hooks.
- `npm run test:index` runs `node --test scripts/build-index.test.mjs`; `npm run typecheck` runs `tsc --noEmit`.
- On pushes to `main` and manual dispatch, the Pages workflow uses Node 20, `npm ci` and `npm run build` with `DEPLOY_TARGET=gh-pages`, adds `out/.nojekyll`, uploads `out/` and deploys to GitHub Pages.

## Conventions and gotchas
- Without `DEPLOY_TARGET=gh-pages`, the `/se-labs` base path is not set.
- `README.md` and the onboard-asset skill mention port 3000, but `package.json` uses 3001. `README.md` also describes `.next/` output and a production server, while `next.config.mjs` uses static export to `out/`.
- The Pages workflow does not pass `NEXT_PUBLIC_GITHUB_OWNER` or `NEXT_PUBLIC_GITHUB_REPO` to the build, so setting GitHub Variables alone has no effect there; the code defaults apply.
- `scripts/bootstrap.ps1` is not part of the site build. It is a lab-only Windows VM script for SQL Server and Azure Arc onboarding.
- Pages deployments use the `pages` concurrency group without cancelling an in-progress deployment.
- The generated index is committed; regenerate and include it when content metadata changes. The index tests also invoke the generator.
