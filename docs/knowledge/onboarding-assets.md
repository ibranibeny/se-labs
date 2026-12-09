# Onboarding Assets

How new assets reach the catalog: maintainer-authored Markdown or the in-app Submit flow.

## Key files
- `.github/skills/onboard-asset/SKILL.md` — authoritative maintainer guide; templates in `.github/skills/onboard-asset/templates/` (`asset.md`, `draft-asset.md`, `lab.md`).
- `src/app/submit/page.tsx`, `src/components/SubmitForm.tsx` — Submit form.
- `src/lib/submit.ts` — validation, Markdown rendering, issue preparation.

## Maintainer path
1. Create `src/content/modules/<slug>.md` (see `content-model.md`) from a template.
2. Optionally add labs in `src/content/labs/` with `module: <slug>` and increasing `nav_order`.
3. `npm run dev` (predev regenerates the index) or `npm run build:index`; verify card, badges, detail page; run `npm run build` before committing.
4. Re-tagging = editing `conversations`, `solution_areas`, `asset_type`, `products` in the frontmatter.

## Submit flow (no backend)
- `validateSubmission` checks against taxonomy ids from `src/data/taxonomy.ts`; `renderAssetMarkdown` builds the file.
- `prepareIssueSubmission` builds a prefilled GitHub "new issue" URL (title `Onboard asset: <title>`, label `asset-submission`) embedding the proposed `src/content/modules/<slug>.md`. If the URL exceeds 6000 chars, a stub is used and the full body is copied to the clipboard.
- Target repo comes from `NEXT_PUBLIC_GITHUB_OWNER` / `NEXT_PUBLIC_GITHUB_REPO`, defaulting to `ibranibeny`/`se-labs` (see `.env.example`).
- A maintainer implements accepted requests via normal review.

## Gotchas
- Use exact taxonomy ids; add new vocabulary in `taxonomy.ts` and `types.ts` together.
- Keep draft asset bodies short: overview plus outbound link.
