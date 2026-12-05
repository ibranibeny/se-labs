# Automation and Workflows

GitHub Actions, agentic workflows, skills and agent instructions in this repo.

## Key files

- `.github/workflows/deploy-gh-pages.yml` — Pages deploy (see `build-and-deploy.md`).
- `.github/workflows/knowledge-base.md` (+ generated `knowledge-base.lock.yml`) — daily / issue-closed / manual agentic workflow that keeps `docs/index.md` and `docs/knowledge/**` in sync via a PR (prefix `[knowledge-base]`); may only touch those paths.
- `.github/workflows/daily-repo-activity-report.md` (+ `.lock.yml`) — daily issue summarizing repo activity (label `report`).
- `.github/knowledge-base.json` — Knowledge Base config (`working_repos`: `self`).
- `.github/skills/onboard-asset/` — skill (SKILL.md + templates) for adding/re-tagging assets.
- `.github/skills/agentic-workflows/SKILL.md` — skill for gh-aw workflows.
- `.github/copilot-instructions.md`, `AGENTS.md` — both tell agents to read `docs/index.md` first and trust code over docs.
- `.github/aw/actions-lock.json` — pinned actions for agentic workflows.

## Conventions

- Edit the `.md` source of an agentic workflow and recompile; never hand-edit `*.lock.yml`.
- Knowledge docs live in `docs/knowledge/`, routed from `docs/index.md`; `docs/superpowers/` (plans, specs) is not part of the knowledge base.
