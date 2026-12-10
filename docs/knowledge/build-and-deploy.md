# Build and Deploy

Local commands, static export settings, and the GitHub Pages deployment workflow.

## Key files
- `package.json` scripts, `next.config.mjs`, `.github/workflows/deploy-gh-pages.yml`, `README.md`.

## Commands
- `npm run dev` — runs `predev` (index build) then `next dev -p 3001`.
- `npm run build` — `prebuild` (index build) then `next build` → static `out/`.
- `npm run typecheck` (`tsc --noEmit`), `npm run build:index`, `npm run test:index`.

## How it works
- `next.config.mjs` sets `output: 'export'`, `images.unoptimized`, and `turbopack.root`.
- When `DEPLOY_TARGET=gh-pages`, `basePath` and `assetPrefix` become `/se-labs`; otherwise served at root.
- Deploy workflow: on push to `main` (or manual dispatch) — Node 20, `npm ci`, `npm run build` with `DEPLOY_TARGET=gh-pages`, `touch out/.nojekyll`, upload `out/`, `actions/deploy-pages`. Concurrency group `pages` without cancellation.
- Live site: https://ibranibeny.github.io/se-labs/.

## Gotchas
- `README.md` mentions port 3000 for dev; `package.json` uses 3001 (code wins).
- Internal links/assets must respect `basePath`; use `next/link` rather than raw hrefs.
- `scripts/bootstrap.ps1` is a PowerShell helper script.
