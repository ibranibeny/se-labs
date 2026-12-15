# Automation and Workflows

GitHub Actions and agentic workflows in this repo.

## Key files
- `.github/workflows/deploy-gh-pages.yml` — Pages deploy (see build-and-deploy).
- `.github/workflows/knowledge-base.md` (+ `.lock.yml`) — "Update Knowledge Base": runs daily, on manual dispatch, and when an issue closes as completed (skipping `report`-labelled issues); opens a PR titled `[knowledge-base] …` with labels `knowledge-base`, `documentation`.
- `.github/workflows/daily-repo-activity-report.md` (+ `.lock.yml`) — daily issue (`Daily Repo Activity:`, labels `report`, `daily-activity`, expires in 7 days).
- `.github/knowledge-base.json` — scope config (`working_repos: self`).
- `.github/skills/` (`agentic-workflows`, `onboard-asset`), `AGENTS.md`, `.github/copilot-instructions.md` — instruct agents to read `docs/index.md` first.

## Conventions
- Edit the `.md` workflow source and recompile the `.lock.yml` (gh-aw); never hand-edit lock files.
- Knowledge workflow only edits `docs/index.md` and `docs/knowledge/**`; leave `docs/superpowers/` alone.
- Agentic workflows use `network: allowed: []` and safe-outputs for writes.
