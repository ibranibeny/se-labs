# Onboarding assets

How to add, re-tag, or submit a catalog asset.

## Key files
- `.github/skills/onboard-asset/SKILL.md` and `templates/` (`asset.md`, `draft-asset.md`, `lab.md`) — guided walkthrough and copy-paste templates.
- `src/content/modules/`, `src/content/labs/` — content destinations.
- `src/app/submit/page.tsx`, `src/components/SubmitForm.tsx`, `src/lib/submit.ts` — in-app submit flow.
- `.env.example` — `NEXT_PUBLIC_GITHUB_OWNER` / `NEXT_PUBLIC_GITHUB_REPO` (defaults `ibranibeny`/`se-labs`).

## Maintainer path
1. Create `src/content/modules/<slug>.md` (slug = filename, kebab-case) with frontmatter (see [content-model.md](content-model.md)).
2. Optionally add labs in `src/content/labs/` with `module: <slug>` and increasing `nav_order`.
3. Run `npm run build:index` (or `npm run dev`) and verify the card, filters, and detail page; then `npm run build`.
4. Re-tagging = edit `conversations` / `solution_areas` / `asset_type` / `products` of the module file.
5. Link-out assets: set `external_url` (and usually `draft: true`); no labs needed.

## Submit flow (non-maintainers)
- `/submit` validates against the taxonomy, previews the card and Markdown, and builds a prefilled GitHub issue containing the proposed module file.
- Large bodies exceed GitHub's URL limit: the body is copied to the clipboard first, and "Continue to GitHub" appears only after the copy succeeds.
- A maintainer implements accepted requests via a normal PR; merging to `main` redeploys. The issue alone never changes the catalog.

## Gotchas
- Never hand-edit `src/generated/catalog-index.json`.
- Commit the regenerated index with content changes (it is tracked).
