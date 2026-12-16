# Automation and workflows

GitHub Agentic Workflows and agent guidance files in this repo.

## Key files
- `.github/workflows/knowledge-base.md` (+ compiled `.lock.yml`) — "Update Knowledge Base": runs daily, on closed (completed) issues, and manually; opens a PR (title prefix `[knowledge-base]`, labels `knowledge-base`, `documentation`) updating `docs/index.md` and `docs/knowledge/`.
- `.github/workflows/daily-repo-activity-report.md` (+ `.lock.yml`) — daily SDLC activity issue (labels `report`, `daily-activity`, assigned to `ibranibeny`, closes older ones, expires 7 days).
- `.github/workflows/deploy-gh-pages.yml` — see [build-and-deploy.md](build-and-deploy.md).
- `.github/knowledge-base.json` — KB config; only `repo: "self"` is in scope.
- `AGENTS.md`, `.github/copilot-instructions.md` — instruct agents to read `docs/index.md` first and trust code over docs.
- `.github/skills/agentic-workflows/`, `.github/skills/onboard-asset/` — project skills.
- `.github/aw/actions-lock.json` — pinned action versions for compiled workflows.

## Conventions
- Edit the `.md` workflow source, then recompile to regenerate the `.lock.yml` (do not hand-edit lock files).
- `docs/superpowers/` holds design specs/plans (e.g. Azure LocalBox asset) and is not part of the KB.
- The KB workflow must not edit anything outside `docs/index.md` and `docs/knowledge/**`.

## Gotchas
- Closed issues labeled `report` do not trigger the KB workflow.
- The `<!-- github-knowledge-base-start -->` blocks in `AGENTS.md`/`copilot-instructions.md` are managed; leave them intact.
