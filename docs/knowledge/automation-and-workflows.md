# Automation and Agent Workflows

GitHub Actions, agentic workflows, skills and Copilot instructions in `.github/`.

## Key files
- `.github/workflows/knowledge-base.md` (+ `.lock.yml`) — daily/issue-closed/manual agentic workflow that updates `docs/index.md` and `docs/knowledge/**` and opens a PR (labels `knowledge-base`, `documentation`; title prefix `[knowledge-base]`). Only those paths are allowed.
- `.github/workflows/daily-repo-activity-report.md` (+ `.lock.yml`) — daily issue summarizing repo activity and SDLC health.
- `.github/workflows/deploy-gh-pages.yml` — Pages deploy (see `build-and-deploy.md`).
- `.github/knowledge-base.json` — config; only `working_repos` entries with `"repo": "self"` are in scope.
- `.github/skills/onboard-asset/` (`SKILL.md`, `templates/asset.md|draft-asset.md|lab.md`) and `.github/skills/agentic-workflows/`.
- `.github/copilot-instructions.md`, `AGENTS.md` — tell Copilot to read `docs/index.md` first.

## Conventions
- Edit the `.md` source of an agentic workflow, then recompile its `.lock.yml` with gh-aw; do not hand-edit lock files.
- Read `docs/index.md` before changing code; trust code over docs.
- Leave `docs/superpowers/` alone (not managed by the knowledge workflow).
