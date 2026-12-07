# Build, Deploy and Automation

Local commands, GitHub Pages deployment, and the agentic workflows / skills in `.github/`.

## Key files

- `package.json` scripts: `dev` (port 3001, after `predev` index build), `build` (after `prebuild`), `start`, `typecheck` (`tsc --noEmit`), `build:index`, `test:index` (`node --test scripts/build-index.test.mjs`).
- `.github/workflows/deploy-gh-pages.yml` — on push to `main` (and manual): Node 20, `npm ci`, `npm run build` with `DEPLOY_TARGET=gh-pages`, `touch out/.nojekyll`, upload `out/` and deploy with `actions/deploy-pages`.
- `.github/workflows/knowledge-base.md` (+ `.lock.yml`) — gh-aw workflow that keeps `docs/index.md` and `docs/knowledge/**` in sync; daily, on completed issue close, or manual; opens a PR via safe-outputs.
- `.github/workflows/daily-repo-activity-report.md` (+ `.lock.yml`) — gh-aw daily report issue.
- `.github/knowledge-base.json` — Knowledge Base config (`working_repos` with `"repo": "self"`).
- `.github/skills/onboard-asset/`, `.github/skills/agentic-workflows/` — project skills.
- `AGENTS.md`, `.github/copilot-instructions.md` — instruct agents to read `docs/index.md` first.
- `scripts/bootstrap.ps1` — PowerShell bootstrap helper.

## How it works

- Static export outputs to `out/`; on Pages the site lives under `/se-labs` (basePath), locally at the root.
- Local dev: `npm install`, `npm run dev` → http://localhost:3001.
- Merging to `main` redeploys the site, which is how new assets publish.

## Conventions

- Run `npm run typecheck`, `npm run test:index` and `npm run build` before committing content or code changes.
- Edit `.md` sources of gh-aw workflows and recompile the `.lock.yml` (never hand-edit lock files); see the `agentic-workflows` skill.
- `docs/superpowers/` holds plans/specs and is not part of the Knowledge Base sync.

## Gotchas

- `README.md` mentions port 3000 for dev, but `package.json` runs `next dev -p 3001`.
- Pages source must be set to GitHub Actions in repo settings; no secrets are needed.
- Branch protection (PR + review) is the intended human gate for submissions.
