# Submit-an-Asset Flow

The client-side `/submit` form that validates a proposed asset against the taxonomy and hands it off as a prefilled GitHub issue (no backend).

## Key files

- `src/app/submit/page.tsx`, `src/components/SubmitForm.tsx` — UI with taxonomy pickers, card preview and Markdown preview.
- `src/lib/submit.ts` — validation, Markdown rendering, issue body/URL building.
- `.env.example` — `NEXT_PUBLIC_GITHUB_OWNER` / `NEXT_PUBLIC_GITHUB_REPO` (defaults `ibranibeny`/`se-labs`, read in `SubmitForm.tsx`).

## How it works

1. `rawFromFormData` → `validateSubmission`: requires title, kebab-case slug (derived via `slugify` if blank), excerpt, valid asset type, ≥1 conversation, ≥1 solution area; optional hex `color`, numeric `order`, `https://` `externalUrl`.
2. `renderAssetMarkdown` produces the `src/content/modules/<slug>.md` file (same frontmatter keys `build-index.mjs` reads); a default body is generated if none is given.
3. `renderIssueBody` embeds that file in a four-backtick fence inside an issue titled `Onboard asset: <title>` with label `asset-submission`.
4. `prepareIssueSubmission`: if the prefilled URL is ≤ 6000 chars it is used directly; otherwise the URL carries a stub and the full body goes to the clipboard. `SubmitForm` only shows "Continue to GitHub" after the clipboard write succeeds.
5. A maintainer reviews the issue and implements it through a normal PR; merging to `main` redeploys.

## Conventions

- Keep `submit.ts` framework-agnostic and in sync with taxonomy ids in `src/data/taxonomy.ts` and the frontmatter schema (see `content-model.md`).
- No secrets are used; everything is public client-side.

## Gotchas

- Changing frontmatter fields in `build-index.mjs` requires updating `renderAssetMarkdown`.
- The README recommends branch protection/CODEOWNERS so an issue alone never changes the catalog; no CODEOWNERS file exists in the repo.
