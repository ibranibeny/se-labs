# Automation and Agent Workflows

GitHub Actions, gh-aw agentic workflows, skills and Copilot instructions that automate this repo.

## Key files

- `.github/workflows/deploy-gh-pages.yml` — Pages deploy (see `build-and-deploy.md`).
- `.github/workflows/knowledge-base.md` (+ `.lock.yml`) — agentic workflow "Update Knowledge Base": runs daily, on closed issues and on manual dispatch; opens a PR (safe-outputs `create-pull-request`) updating `docs/index.md` and `docs/knowledge/**`.
- `.github/workflows/daily-repo-activity-report.md` (+ `.lock.yml`) — daily agentic workflow that files an issue summarizing 24h activity and SDLC health.
- `.github/knowledge-base.json` — config; only `working_repos` entries with `"repo": "self"` are in scope.
- `.github/skills/onboard-asset/` — skill for adding/re-tagging assets (see `content-model.md`).
- `.github/skills/agentic-workflows/SKILL.md` — skill for authoring/debugging gh-aw workflows.
- `.github/aw/actions-lock.json` — pinned action versions for gh-aw.
- `AGENTS.md`, `.github/copilot-instructions.md` — contain the Knowledge Base block: read `docs/index.md` first, open only relevant docs, trust code over docs.
- `scripts/bootstrap.ps1` — Windows VM bootstrap for the Azure Arc lab content (installs SQL Server 2022 Evaluation, onboards to Arc; lab-only IMDS blocking). Not part of the app build.

## Conventions

- Edit the `.md` source of an agentic workflow and recompile its `.lock.yml` with gh-aw; never hand-edit lock files.
- The `<!-- github-knowledge-base-start/end -->` blocks in `AGENTS.md` and `.github/copilot-instructions.md` are managed; leave them intact.
- Knowledge docs live only in `docs/index.md` and `docs/knowledge/`; `docs/superpowers/` is unrelated design history.

## Gotchas

- Agentic workflows write to GitHub only through safe-outputs (PRs/issues); `gh` is read-only in the agent.
