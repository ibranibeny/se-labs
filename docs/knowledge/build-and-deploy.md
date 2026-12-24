# Build and Deploy

Local commands, static export and GitHub Pages deployment.

## Key files
- `package.json`, `next.config.mjs`, `.github/workflows/deploy-gh-pages.yml`, `public/.nojekyll`, `.env.example`, `public/404.html`.

## How it works
- Run `npm ci` first; the index builder needs the `front-matter` dependency.
- `npm run dev` serves port 3001 (`README.md` and the onboard-asset skill still say 3000). `npm run dev` and `npm run build` first regenerate `src/generated/catalog-index.json` through npm pre-hooks.
- `npm run test:index` runs `node --test scripts/build-index.test.mjs`; `npm run typecheck` runs `tsc --noEmit`.
- On pushes to `main` and manual dispatch, the Pages workflow uses Node 20, `npm ci` and `npm run build` with `DEPLOY_TARGET=gh-pages`, adds `out/.nojekyll`, uploads `out/` and deploys to GitHub Pages.

## Conventions and gotchas
- Without `DEPLOY_TARGET=gh-pages`, the `/se-labs` base path is not set.
- Pages deployments use the `pages` concurrency group without cancelling an in-progress deployment.
- The Pages workflow does not run tests or typecheck, and no workflow validates pull requests; run them locally.
- The Pages workflow does not pass `NEXT_PUBLIC_GITHUB_OWNER`/`REPO` to the build, so GitHub Variables alone have no effect (contrary to `README.md`); the code defaults apply.
- `public/404.html` redirects to `/se-labs/`; its comment about hash routing is outdated (the app uses path routes).
- `scripts/bootstrap.ps1` is an Azure Arc lab script run inside a lab VM, not repository setup.
- The generated index is committed; regenerate and include it when content metadata changes. The index tests also invoke the generator.
