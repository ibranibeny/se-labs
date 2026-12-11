# Onboarding Assets

How to add or re-tag a catalog asset, by hand or via the in-app submit flow.

## Key files

- `.github/skills/onboard-asset/SKILL.md` — full guided procedure and checklist; templates in `.github/skills/onboard-asset/templates/` (`asset.md`, `draft-asset.md`, `lab.md`).
- `src/app/submit/page.tsx`, `src/components/SubmitForm.tsx`, `src/lib/submit.ts` — `/submit` form.
- Schema details: [content-model.md](content-model.md).

## Maintainer steps

1. Create `src/content/modules/<slug>.md` (kebab-case slug equal to filename) with taxonomy fields.
2. Optionally add `src/content/labs/*.md` with `module: <slug>` and increasing `nav_order`.
3. Run `npm run build:index` (or `npm run dev`), check the card and detail page, then `npm run typecheck` and `npm run build`.
4. To re-tag, edit `conversations` / `solution_areas` / `asset_type` / `products` in the module file and rebuild the index.

## Submit flow

`/submit` validates against the taxonomy in the browser (`validateSubmission`, `slugify` in `src/lib/submit.ts`), shows card and Markdown previews, and builds a prefilled GitHub issue containing the proposed module file. Small submissions open GitHub directly; large ones are copied to the clipboard first and "Continue to GitHub" only appears after the copy succeeds. A maintainer implements accepted requests through a PR; nothing changes the catalog until merged to `main`.

## Gotchas

- Never hand-edit `src/generated/catalog-index.json`.
- Draft assets with `external_url` need no labs; in-repo workshops need labs.
