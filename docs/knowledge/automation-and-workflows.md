# Automation and agentic workflows

GitHub Actions and gh-aw (agentic) workflows plus agent guidance files.

## Key files
- `.github/workflows/knowledge-base.md` (+ `.lock.yml`) — "Update Knowledge Base": daily, on completed non-`report` issue close, or manual; maintains `docs/index.md` and `docs/knowledge/**` and opens a PR.
- `.github/workflows/daily-repo-activity-report.md` (+ `.lock.yml`) — daily issue "Daily Repo Activity:" (labels `report`, `daily-activity`, older ones auto-closed, expire 7 days) summarizing commits/PRs/issues/runs/deploys.
- `.github/workflows/deploy-gh-pages.yml` — see [build-and-deploy.md](build-and-deploy.md).
- `.github/knowledge-base.json` — scope config (`working_repos` entry `self`).
- `AGENTS.md`, `.github/copilot-instructions.md` — instruct agents to read `docs/index.md` first.
- `.github/skills/agentic-workflows/`, `.github/skills/onboard-asset/` — project skills; `.github/aw/actions-lock.json`.

## Conventions
- Edit the `.md` source of an agentic workflow, then recompile the `.lock.yml` (gh-aw); do not hand-edit lock files.
- Knowledge docs live only in `docs/index.md` and `docs/knowledge/`; `docs/superpowers/` is not managed by the sync.

## Gotchas
- Agentic workflows write via safe-outputs, not direct pushes.
