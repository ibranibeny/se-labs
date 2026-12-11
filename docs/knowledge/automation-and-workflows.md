# Automation and Workflows

GitHub Actions and agentic workflows, plus how Copilot is pointed at the Knowledge Base.

## Key files

- `.github/workflows/deploy-gh-pages.yml` — site deploy (see [build-and-deploy.md](build-and-deploy.md)).
- `.github/workflows/knowledge-base.md` (+ compiled `knowledge-base.lock.yml`) — "Update Knowledge Base" agentic workflow: runs daily, on manual dispatch, and when an issue is closed as completed (skips issues labelled `report`). Opens a PR titled `[knowledge-base] ...` with labels `knowledge-base`, `documentation`.
- `.github/workflows/daily-repo-activity-report.md` (+ `.lock.yml`) — daily agentic workflow that creates a `report`/`daily-activity` issue (prefix `Daily Repo Activity:`, assigned to `ibranibeny`, expires in 7 days).
- `.github/knowledge-base.json` — config; only `working_repos` entries with `"repo": "self"` are used.
- `.github/copilot-instructions.md`, `AGENTS.md` — instruct Copilot to read `docs/index.md` first, then only relevant knowledge docs.
- `.github/skills/agentic-workflows/SKILL.md`, `.github/skills/onboard-asset/SKILL.md` — project skills.

## Conventions

- Edit the `.md` source of agentic workflows and recompile the `.lock.yml` with gh-aw tooling; do not hand-edit lock files.
- Agentic workflows run with `network.allowed: []` and write only through safe outputs.
- The knowledge workflow may edit only `docs/index.md` and `docs/knowledge/**`; `docs/superpowers/` (plans/specs) is left alone.

## Gotchas

- The block between `github-knowledge-base-start`/`end` markers in `AGENTS.md` and `.github/copilot-instructions.md` is managed; keep it intact.
