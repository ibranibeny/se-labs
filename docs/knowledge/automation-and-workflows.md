# Automation and Workflows

Submit-an-asset flow, agentic workflows, and agent instructions.

## Key files
- `src/lib/submit.ts`, `src/components/SubmitForm.tsx`, `src/app/submit/page.tsx` – submission flow.
- `.env.example` – `NEXT_PUBLIC_GITHUB_OWNER` / `NEXT_PUBLIC_GITHUB_REPO` (default `ibranibeny`/`se-labs`).
- `.github/workflows/knowledge-base.md` (+ `.lock.yml`) – daily/issue-closed/dispatch workflow that updates `docs/` and opens a PR labeled `knowledge-base`.
- `.github/workflows/daily-repo-activity-report.md` (+ `.lock.yml`) – daily issue summarizing activity.
- `.github/skills/` – `onboard-asset`, `agentic-workflows`; `AGENTS.md`, `.github/copilot-instructions.md` – tell agents to read `docs/index.md` first.
- `.github/knowledge-base.json` – KB config (`working_repos`: `self`).

## Submit flow
- `validateSubmission` checks against taxonomy (kebab-case slug, hex color, https `external_url`, ≥1 conversation and solution area).
- `renderAssetMarkdown` produces the front matter + body; `prepareIssueSubmission` builds a prefilled GitHub "new issue" URL (label `asset-submission`, title `Onboard asset: <title>`).
- URLs over 6000 chars use a stub body and put the full body on the clipboard.
- No backend: a maintainer implements an accepted issue via PR; merging to `main` redeploys.

## Conventions / gotchas
- Edit the `.md` source of agentic workflows, then recompile the `.lock.yml` (gh-aw); don't hand-edit lock files.
- KB workflow only edits `docs/index.md` and `docs/knowledge/**`; `docs/superpowers/` holds separate plans/specs.
