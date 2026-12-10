# Submit-an-asset Flow

The client-side `/submit` form that turns a proposed asset into a prefilled GitHub issue (no backend or secrets).

## Key files
- `src/app/submit/page.tsx`, `src/components/SubmitForm.tsx` — UI with taxonomy pickers and live previews.
- `src/lib/submit.ts` — `validateSubmission`, `slugify`, `renderAssetMarkdown`, `renderIssueBody`, `buildPrefilledIssueUrl`, `prepareIssueSubmission`, `rawFromFormData`.

## How it works
- Validation: title, excerpt required; slug kebab-case (derived from title if blank); asset type, ≥1 conversation and ≥1 solution area from `src/data/taxonomy.ts`; `color` hex `#RRGGBB`; `order` numeric; `externalUrl` must be https.
- `renderAssetMarkdown` emits the frontmatter that `scripts/build-index.mjs` reads (`draft: true`, `external_url`, etc.), with a default body if none given.
- The issue is titled `Onboard asset: <title>`, labelled `asset-submission`, and includes the proposed file and a reviewer checklist.
- If the prefilled URL exceeds 6000 characters (`ISSUE_URL_MAX`), the URL carries a stub and the full body is returned as `clipboard` for the user to paste.
- Repo target comes from `NEXT_PUBLIC_GITHUB_OWNER` / `NEXT_PUBLIC_GITHUB_REPO` (defaults `ibranibeny` / `se-labs`) in `SubmitForm.tsx`.

## Conventions
- Keep `submit.ts` framework-agnostic; keep its rendered frontmatter in sync with the builder's fields.
- An issue never changes the catalog; a maintainer implements it via PR to `main`.
