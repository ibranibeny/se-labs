# Automation and Workflows

GitHub Agentic Workflows and Copilot guidance files that maintain this repo.

## Key files

- `.github/workflows/knowledge-base.md` (+ compiled `knowledge-base.lock.yml`) — "Update Knowledge Base".
- `.github/workflows/daily-repo-activity-report.md` (+ `.lock.yml`) — daily activity/SDLC report.
- `.github/workflows/deploy-gh-pages.yml` — plain Actions deploy (see `build-and-deploy.md`).
- `.github/knowledge-base.json` — KB config; only `working_repos` entries with `"repo": "self"` are in scope.
- `.github/aw/actions-lock.json` — pinned action versions for gh-aw.
- `.github/skills/agentic-workflows/`, `.github/skills/onboard-asset/` — Copilot skills.
- `AGENTS.md`, `.github/copilot-instructions.md` — instruct Copilot to read `docs/index.md` first.

## How it works

- Knowledge Base workflow: runs daily, on manual dispatch, and when an issue closes as `completed` (skipped for issues labelled `report`). It rewrites `docs/index.md` and `docs/knowledge/**` and opens a PR titled `[knowledge-base] …` with labels `knowledge-base`, `documentation`. Allowed files are restricted to those paths; `protected-files: blocked`; older KB PRs are closed.
- Daily report: creates an issue prefixed `Daily Repo Activity:` with labels `report`, `daily-activity`, assigned to `ibranibeny`, closing older ones, expiring after 7 days.
- Both use `safe-outputs` (writes go through declared outputs), `network.allowed: []`, and read-only `permissions`.

## Conventions

- Edit the `.md` workflow source, then recompile the `.lock.yml` with the gh-aw tooling (see the `agentic-workflows` skill); never hand-edit lock files.
- `docs/superpowers/` is outside the KB's remit and must not be changed by the KB workflow.
- The `<!-- github-knowledge-base-start/end -->` block in `AGENTS.md` and `.github/copilot-instructions.md` is managed; don't alter it by hand.

## Gotchas

- Knowledge docs must reflect code; when they disagree, the code wins.
