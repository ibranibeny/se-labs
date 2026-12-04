# Automation and Workflows

GitHub Actions and agentic workflows that run in this repository.

## Key files

- `.github/workflows/knowledge-base.md` (+ compiled `knowledge-base.lock.yml`) — daily, on completed issue close, or manual; keeps `docs/index.md` and `docs/knowledge/**` in sync and opens a PR labeled `knowledge-base`, `documentation` (title prefix `[knowledge-base]`). It may only touch those paths.
- `.github/workflows/daily-repo-activity-report.md` (+ `.lock.yml`) — daily SDLC activity report issue (labels `report`, `daily-activity`).
- `.github/workflows/deploy-gh-pages.yml` — see `build-and-deploy.md`.
- `.github/knowledge-base.json` — scope of the knowledge base (`working_repos` with `"repo": "self"`).
- `.github/skills/agentic-workflows/`, `.github/skills/onboard-asset/` — Copilot skills.
- `AGENTS.md`, `.github/copilot-instructions.md` — instruct agents to read `docs/index.md` first.

## Conventions

- Edit the `.md` workflow source and recompile the `.lock.yml` (gh-aw); do not hand-edit lock files.
- `docs/superpowers/` is not managed by the knowledge-base workflow.

## Gotchas

- Knowledge-base runs skip issues not closed as completed and issues labeled `report`.
