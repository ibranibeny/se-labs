# Submit Flow and Automation

The in-app "Submit an asset" issue handoff, the agentic workflows, and the Copilot guidance files.

## Key files

- `src/app/submit/page.tsx`, `src/components/SubmitForm.tsx` — the `/submit` form with card and Markdown previews.
- `src/lib/submit.ts` — validation against the taxonomy (`validateSubmission`), `slugify`, `renderAssetMarkdown`, `assetFilePath`, `renderIssueBody`, `buildPrefilledIssueUrl`, `prepareIssueSubmission`.
- `.github/workflows/knowledge-base.md` (+ `.lock.yml`) — daily/issue-closed/manual workflow that updates `docs/index.md` and `docs/knowledge/**` via PR.
- `.github/workflows/daily-repo-activity-report.md` (+ `.lock.yml`) — daily issue summarizing 24h of repo activity and SDLC health (labels `report`, `daily-activity`).
- `.github/skills/onboard-asset/`, `.github/skills/agentic-workflows/` — Copilot skills.
- `AGENTS.md`, `.github/copilot-instructions.md` — instruct Copilot to read `docs/index.md` first.
- `.github/knowledge-base.json` — Knowledge Base config (`working_repos`: `self`).

## Submit flow

- Fully client-side; no backend or secrets. Validation: slug regex `^[a-z0-9]+(?:-[a-z0-9]+)*$`, hex color `#RRGGBB`, `external_url` must be `https:`, ids must exist in the taxonomy.
- Builds a prefilled GitHub new-issue URL (label `asset-submission`) containing the proposed `src/content/modules/<slug>.md`.
- If the URL would exceed `ISSUE_URL_MAX` (6000 chars), the body is copied to the clipboard and the user is shown a Continue-to-GitHub step only after copying succeeds.
- A maintainer reviews the issue and merges a PR; an issue alone never changes the catalog. README recommends protecting `main` (PR + review).

## Agentic workflows

- Authored as `.md` with frontmatter and compiled to `.lock.yml` (gh-aw). Edit the `.md` and recompile; do not hand-edit lock files. `.github/aw/actions-lock.json` pins actions.
- Knowledge-base workflow: may only write `docs/index.md` and `docs/knowledge/**`; PRs are titled with `[knowledge-base]` and labelled `knowledge-base`, `documentation`.
- Both workflows use `network.allowed: []` and safe-outputs for writes.

## Gotchas

- Knowledge Base docs must stay out of `docs/superpowers/`.
- Changing submit validation should stay consistent with `src/data/taxonomy.ts` and the frontmatter schema in `content-model.md`.
