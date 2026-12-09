# Automation and Workflows

GitHub Actions and agent configuration in this repo.

## Key files
- `.github/workflows/deploy-gh-pages.yml` — Pages deploy (see `build-and-deploy.md`).
- `.github/workflows/knowledge-base.md` (+ compiled `.lock.yml`) — agentic workflow "Update Knowledge Base": daily, on completed non-`report` issue close, and manual; opens a PR limited to `docs/index.md` and `docs/knowledge/**`, labels `knowledge-base`, `documentation`, title prefix `[knowledge-base] `.
- `.github/workflows/daily-repo-activity-report.md` (+ `.lock.yml`) — daily agentic report issue (labels `report`, `daily-activity`, prefix `Daily Repo Activity:`, expires in 7 days).
- `.github/knowledge-base.json` — KB config; only `working_repos` entries with `"repo": "self"` are used.
- `AGENTS.md`, `.github/copilot-instructions.md` — instruct agents to read `docs/index.md` first and trust code over docs.
- `.github/skills/onboard-asset/`, `.github/skills/agentic-workflows/` — Copilot skills.
- `.github/aw/actions-lock.json` — pinned action versions for gh-aw.

## Conventions
- Edit the `.md` source of agentic workflows, then recompile the `.lock.yml` with gh-aw; never hand-edit lock files.
- Agentic workflows run with `network.allowed: []` and write only through safe-outputs.
- `docs/superpowers/` holds plans/specs and is not managed by the KB workflow.
