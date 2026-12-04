# Onboarding Assets

How new assets reach the catalog: maintainer-authored Markdown or the in-app Submit form that files a GitHub issue.

## Key files

- `.github/skills/onboard-asset/SKILL.md` and `templates/{asset,draft-asset,lab}.md` — the authoritative maintainer guide and templates.
- `src/app/submit/page.tsx`, `src/components/SubmitForm.tsx` — the `/submit` form.
- `src/lib/submit.ts` — validation (slug regex, hex color, https-only `external_url`, taxonomy ids), `renderAssetMarkdown`, and issue preparation (`prepareIssueSubmission`).

## Flow

1. Submitter fills `/submit`; the client validates and opens a prefilled GitHub issue ("Onboard asset: <title>") containing the proposed `src/content/modules/<slug>.md` in a fenced block, with a reviewer checklist.
2. A maintainer/agent creates the file, a PR merges it, and the issue is closed (this also triggers the knowledge-base workflow).
3. Repo owner/name for the issue target come from `NEXT_PUBLIC_GITHUB_REPO` (default `se-labs`) in `src/components/SubmitForm.tsx`.

## Conventions

- File name = `slug` = kebab-case title.
- Run `npm run build:index` (or `npm run dev`) to preview; `npm run build` before committing.
- Frontmatter details: see `content-model.md`.

## Gotchas

- Submitted proposals may omit `external_url`/`source_*`; maintainers add them when content lives elsewhere (as done for the Cloud PKI demo).
- The submit flow is client-side only (static export); there is no server endpoint.
