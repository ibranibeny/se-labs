# Automation and Workflows

GitHub Actions and agentic workflows in this repository, plus Copilot guidance files.

## Key files

- `.github/workflows/deploy-gh-pages.yml` — Pages deploy (see `build-and-deploy.md`).
- `.github/workflows/knowledge-base.md` (+ compiled `knowledge-base.lock.yml`) — agentic workflow that keeps `docs/index.md` and `docs/knowledge/**` in sync; runs daily, on completed (not "not planned") issue closes excluding `report`-labelled issues, and on dispatch. Opens PRs titled `[knowledge-base] ...` with labels `knowledge-base`, `documentation`.
- `.github/knowledge-base.json` — config; only `working_repos` entries with `"repo": "self"` are in scope.
- `.github/workflows/daily-repo-activity-report.md` (+ `.lock.yml`) — daily SDLC activity report issue (title prefix `Daily Repo Activity:`, labels `report`, `daily-activity`, previous ones closed, expires in 7 days).
- `.github/skills/agentic-workflows/SKILL.md`, `.github/skills/onboard-asset/SKILL.md` — Copilot skills.
- `AGENTS.md`, `.github/copilot-instructions.md` — tell Copilot to read `docs/index.md` first and trust code over docs.
- `.github/aw/actions-lock.json` — pinned action versions for agentic workflows.

## Conventions

- Edit the `.md` workflow source, then recompile the `.lock.yml` with gh-aw; never hand-edit lock files.
- Do not touch `docs/superpowers/` from the knowledge workflow.

## Gotchas

- Agentic workflows run with network `allowed: []` and write only via safe-outputs.
- `AGENTS.md` and `copilot-instructions.md` hold only the managed Knowledge Base block between `github-knowledge-base-start/end` markers.
