# Build and Deploy

Local commands, static export and GitHub Pages deployment.

## Key files
- `package.json`, `next.config.mjs`, `.github/workflows/deploy-gh-pages.yml`, `public/.nojekyll`, `.env.example`.

## How it works
- `npm run dev` serves port 3001. `npm run dev` and `npm run build` first regenerate `src/generated/catalog-index.json` through npm pre-hooks.
- `npm run test:index` runs `node --test scripts/build-index.test.mjs`; `npm run typecheck` runs `tsc --noEmit`.
- On pushes to `main` and manual dispatch, the Pages workflow uses Node 20, `npm ci` and `npm run build` with `DEPLOY_TARGET=gh-pages`, adds `out/.nojekyll`, uploads `out/` and deploys to GitHub Pages.

## Conventions and gotchas
- `README.md` and `.github/skills/onboard-asset/SKILL.md` give `localhost:3000` for `npm run dev`, but `package.json` sets port 3001.
- `scripts/bootstrap.ps1` is not part of the site build: it is an Azure Arc lab script that runs inside a Windows Server VM to install SQL Server and onboard the machine.
- The comment in `public/404.html` mentions hash routing, but the app uses App Router path routes under `src/app/`. The file redirects to `/se-labs/`.
- Without `DEPLOY_TARGET=gh-pages`, the `/se-labs` base path is not set.
- Pages deployments use the `pages` concurrency group without cancelling an in-progress deployment.
- The generated index is committed; regenerate and include it when content metadata changes. The index tests also invoke the generator.
