# Onboarding Assets

How new assets reach the catalog: direct Markdown edits by maintainers, or the in-app `/submit` issue flow.

## Key files

- `.github/skills/onboard-asset/SKILL.md` — guided walkthrough and templates.
- `src/app/submit/page.tsx`, `src/components/SubmitForm.tsx` — the form UI (taxonomy pickers, card preview, Markdown preview).
- `src/lib/submit.ts` — validation, `renderAssetMarkdown`, `renderIssueBody`, `prepareIssueSubmission`.
- `.env.example` — `NEXT_PUBLIC_GITHUB_OWNER`, `NEXT_PUBLIC_GITHUB_REPO` (default `ibranibeny`/`se-labs`).

## Maintainer path

1. Create `src/content/modules/<slug>.md` (see `content-model.md`).
2. Optionally add `src/content/labs/*.md` with `module: <slug>`.
3. `npm run build:index` (or `npm run dev`), verify the card, then `npm run build`.
4. Re-tag by editing `conversations` / `solution_areas` / `asset_type` / `products` in the module file.

## Submit flow (no backend)

- Browser validates (`validateSubmission`): title, excerpt required; slug kebab-case (`^[a-z0-9]+(?:-[a-z0-9]+)*$`, derived from title if blank); valid asset type; ≥1 conversation and ≥1 solution area; color `#RRGGBB`; numeric order; `external_url` must be `https://`.
- It builds an issue titled `Onboard asset: <title>` with label `asset-submission`, embedding the proposed file in a four-backtick fence.
- If the prefilled URL exceeds 6000 chars (`ISSUE_URL_MAX`), the full body is copied to the clipboard and the URL carries only a stub. `SubmitForm.tsx` only reveals "Continue to GitHub" after the clipboard write succeeds.
- A maintainer implements accepted issues through a normal PR; merging to `main` redeploys.

## Conventions

- Keep `validateSubmission` in sync with `src/data/taxonomy.ts` — it validates against those lists.
- If you add frontmatter fields to the index builder, update `renderAssetMarkdown` and the form if they should be submittable.

## Gotchas

- The submit flow never writes to the repo; it needs a human to create the file.
- README suggests protecting `main` (PR + review + checks) as the human gate.
