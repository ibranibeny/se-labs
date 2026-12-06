# Build, Deploy and Automation

Build/deploy pipeline to GitHub Pages and the agentic workflows under `.github/`.

## Key files

- `.github/workflows/deploy-gh-pages.yml` — deploy workflow.
- `.github/workflows/knowledge-base.md` (+ `.lock.yml`) — "Update Knowledge Base" agentic workflow.
- `.github/workflows/daily-repo-activity-report.md` (+ `.lock.yml`) — daily activity report.
- `.github/knowledge-base.json`, `AGENTS.md`, `.github/copilot-instructions.md` — knowledge base config and agent instructions.
- `.github/skills/` — `agentic-workflows`, `onboard-asset`. `scripts/bootstrap.ps1` — local bootstrap helper.

## Deploy

- Triggers: push to `main` and manual dispatch. Node 20, `npm ci`, `npm run build` with `DEPLOY_TARGET=gh-pages`, `touch out/.nojekyll`, upload `out/` and deploy with `actions/deploy-pages`.
- Live site: `https://ibranibeny.github.io/se-labs/`.
- Concurrency group `pages`, no cancel of in-progress deploys.

## Agentic workflows

- Sources are the `.md` files; `.lock.yml` files are compiled output (do not hand-edit; recompile with gh-aw).
- Knowledge Base workflow: runs daily, on closed (completed, non-`report`) issues, and manually; only creates PRs (title prefix `[knowledge-base]`, labels `knowledge-base`, `documentation`) editing `docs/index.md` and `docs/knowledge/**`.
- Daily report: opens an issue prefixed `Daily Repo Activity:` with labels `report`, `daily-activity`.
- Both use no network (`network.allowed: []`) and `mentions: false`.

## Checks

- `npm run typecheck`, `npm run test:index`, `npm run build`. The deploy workflow only runs the build.

## Gotchas

- `docs/superpowers/` is not part of the knowledge base; leave untouched.
- Dev server uses port 3001 (`package.json`), though README mentions 3000.
