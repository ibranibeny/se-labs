# Onboarding assets

How new catalog assets get added: manually via Markdown, or through the in-portal Submit flow that opens a GitHub issue.

## Key files
- `README.md` ("Adding a new asset") and `.github/skills/onboard-asset/SKILL.md` with `templates/asset.md`, `draft-asset.md`, `lab.md`.
- `src/app/submit/page.tsx`, `src/components/SubmitForm.tsx`, `src/lib/submit.ts`.

## Manual path
1. Create `src/content/modules/<slug>.md` with frontmatter ([content-model.md](content-model.md)).
2. Optionally add `src/content/labs/*.md` with `module: <slug>`.
3. Run `npm run dev` (or `npm run build:index`); optionally add a test to `scripts/build-index.test.mjs`.
4. Re-tag by editing `conversations` / `solution_areas` / `asset_type` / `products`.

## Submit flow (`src/lib/submit.ts`)
- Client-side only, no backend/secrets. `validateSubmission` checks against taxonomy: title, excerpt required; slug kebab-case (`SLUG_RE`, derived from title if blank); ≥1 conversation and solution area; valid asset type; color `#RRGGBB`; `order` numeric; `externalUrl` must be https.
- `renderAssetMarkdown` writes the frontmatter + body (default body links to the external URL); `renderIssueBody` embeds it in a 4-backtick fence with a reviewer checklist.
- Issue title `Onboard asset: <title>`, label `asset-submission`. URLs over ~6000 chars (`ISSUE_URL_MAX`) use a stub body and the full body is copied to the clipboard; GitHub only opens after clipboard success.
- Repo coordinates from `NEXT_PUBLIC_GITHUB_OWNER` / `NEXT_PUBLIC_GITHUB_REPO` (defaults `ibranibeny`/`se-labs` per README).

## Gotchas
- An issue never changes the catalog; a maintainer implements it via PR to `main`, which redeploys.
- `renderAssetMarkdown` output must stay compatible with `build-index.mjs` field names.
