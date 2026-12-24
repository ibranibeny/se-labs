# Automation and Workflows

GitHub Actions and agentic workflows used by this repository.

## Key files
- `.github/workflows/deploy-gh-pages.yml` — Pages build and deployment.
- `.github/workflows/knowledge-base.md` and its `.lock.yml` — daily and manually dispatched knowledge sync, also triggered when an issue closes as completed unless labelled `report`. It requests a PR with the `knowledge-base` and `documentation` labels.
- `.github/workflows/daily-repo-activity-report.md` and its `.lock.yml` — daily or manually dispatched activity report issue, labelled `report` and `daily-activity` and set to expire after seven days.
- `.github/knowledge-base.json` — knowledge sync scope.
- `.github/skills/agentic-workflows/`, `.github/skills/onboard-asset/` — agent skills.
- `AGENTS.md`, `.github/copilot-instructions.md` — Knowledge Base instructions: read `docs/index.md` before changing code.
- `.github/aw/actions-lock.json` — gh-aw action pins.

## Conventions and gotchas
- Edit the agentic workflow `.md` source and recompile its `.lock.yml` with gh-aw rather than hand-editing generated lock files.
- The knowledge workflow restricts changes to `docs/index.md` and `docs/knowledge/**`; leave `docs/superpowers/` untouched.
- The agentic workflow sources restrict network access and use safe outputs for writes. PR creation also depends on repository Actions permissions.
