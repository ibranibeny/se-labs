# Submit-an-asset Flow

Client-side `/submit` form that turns a proposed asset into a prefilled GitHub issue without any secrets.

## Key files

- `src/app/submit/page.tsx` — page wrapper.
- `src/components/SubmitForm.tsx` — form UI with taxonomy pickers, card preview and Markdown preview.
- `src/lib/submit.ts` — `validateSubmission`, `renderAssetMarkdown`, `renderIssueBody`, `buildPrefilledIssueUrl`, `prepareIssueSubmission`, `assetFilePath`, `slugify`.

## How it works

- Validation (in browser): title, kebab-case slug (derived from title if blank), excerpt, valid asset type, ≥1 conversation, ≥1 solution area, optional hex `color`, numeric `order`, `external_url` must be `https://`.
- Output is a proposed `src/content/modules/<slug>.md` embedded in an issue body.
- If the prefilled URL is ≤ `ISSUE_URL_MAX` (6000 chars) it opens directly; otherwise the body is copied to the clipboard first and a "Continue to GitHub" step appears only after the copy succeeds.
- Repo coordinates come from `NEXT_PUBLIC_GITHUB_OWNER` / `NEXT_PUBLIC_GITHUB_REPO` (defaults `ibranibeny` / `se-labs`).
- A maintainer reviews the issue and implements it through a normal PR; merging to `main` redeploys.

## Conventions

- Validation must stay in sync with `src/data/taxonomy.ts` and the frontmatter schema in `content-model.md`.
- No server code: the site is a static export.
