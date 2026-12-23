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
- `README.md` and `.github/skills/onboard-asset/SKILL.md` cite port 3000, but `package.json` runs `next dev -p 3001`.
- `next.config.mjs` uses `output: 'export'`, so the build output to serve is `out/`; do not rely on the README's `.next/` and `npm start` notes.
- The Pages workflow does not run `test:index` or `typecheck`, and does not pass the `NEXT_PUBLIC_GITHUB_*` variables to the build. No workflow here runs on pull requests as CI, so run checks locally.
- `public/404.html` redirects to `/se-labs/`; its comment about hash routing is outdated (the app uses path routes under `src/app/`).
- `scripts/bootstrap.ps1` is not part of the site build: it is an Azure Arc lab VM script (installs SQL Server and onboards to Arc).
- Pages deployments use the `pages` concurrency group without cancelling an in-progress deployment.
- The generated index is committed; regenerate and include it when content metadata changes. The index tests also invoke the generator.
