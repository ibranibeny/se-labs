# Onboarding Assets

How to add or re-tag a catalog asset, and how the in-app Submit flow works.

## Key files

- `.github/skills/onboard-asset/SKILL.md` — authoritative maintainer guide, with checklist.
- `.github/skills/onboard-asset/templates/` — `asset.md`, `draft-asset.md`, `lab.md`.
- `src/app/submit/page.tsx`, `src/components/SubmitForm.tsx`, `src/lib/submit.ts` — Submit flow.
- Schema details: `content-model.md`.

## Maintainer steps

1. Copy a template to `src/content/modules/<slug>.md` (slug = kebab-case = filename).
2. Fill frontmatter using valid ids from `src/data/taxonomy.ts`; set `order`.
3. Optional: add labs in `src/content/labs/` with `module: <slug>` and increasing `nav_order`.
4. For content hosted elsewhere: `draft: true` and `external_url: "https://..."`, no labs.
5. Run `npm run build:index`, preview with `npm run dev`, then `npm run typecheck` and `npm run build`.
6. Re-tagging = edit frontmatter, rerun `npm run build:index`.

## Submit flow (client-side, no backend)

- `validateSubmission` in `src/lib/submit.ts` checks title, kebab-case slug (`^[a-z0-9]+(?:-[a-z0-9]+)*$`), excerpt, asset type, at least one conversation and solution area, `#RRGGBB` color, numeric order, and `external_url` as a valid `https:` URL.
- `renderAssetMarkdown` produces the module file; `renderIssueBody` embeds it in a four-backtick fence with a reviewer checklist.
- `buildPrefilledIssueUrl` opens a prefilled `issues/new` URL with label `asset-submission`; URLs are kept under ~6000 chars (`ISSUE_URL_MAX`) because GitHub rejects long ones.
- A maintainer then creates the file from the issue via normal review.

## Gotchas

- Never edit `src/generated/catalog-index.json` by hand.
- Slug must equal the filename; the index derives the slug from the filename, not the `slug` field.
- Labs inherit the asset taxonomy; don't repeat it on labs.
