# Onboarding Assets

How new assets reach the catalog: maintainer-authored files or the in-app Submit flow.

## Key files
- `.github/skills/onboard-asset/SKILL.md` and `templates/{asset,draft-asset,lab}.md` — step-by-step guide and templates.
- `src/app/submit/page.tsx`, `src/components/SubmitForm.tsx` — Submit an asset form (`/submit`).
- `src/lib/submit.ts` — validation (`validateSubmission`), `renderAssetMarkdown`, `renderIssueBody`, `prepareIssueSubmission`.
- `scripts/build-index.test.mjs` — per-asset regression tests.

## How it works
1. Submit form validates against taxonomy (title, kebab-case slug, excerpt, valid asset type, ≥1 conversation and solution area, hex color, numeric order, `https:` external URL).
2. It opens a prefilled GitHub new-issue URL (label `asset-submission`, title `Onboard asset: <title>`) in `NEXT_PUBLIC_GITHUB_OWNER`/`NEXT_PUBLIC_GITHUB_REPO` (defaults `ibranibeny`/`se-labs`). No backend or secrets. Bodies over ~6000 URL chars go via the clipboard.
3. The issue embeds the proposed `src/content/modules/<slug>.md`; a maintainer (or agent) creates the file via PR, and closing the issue triggers the knowledge-base workflow.

## Conventions
- Slug = filename. Run `npm run build:index`, `npm run typecheck`, `npm run build` before committing.
- Submit form has no `source_site`/`source_repo` fields; maintainers add them in the PR when needed.
- Add a test in `scripts/build-index.test.mjs` for notable assets and keep `order` placement intentional.

## Gotchas
- The form only offers External URL together with Draft; non-draft external assets are set manually in the file.
