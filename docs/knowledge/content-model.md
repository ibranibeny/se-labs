# Content model and index builder

Frontmatter schema for assets (modules) and labs, the GTM taxonomy, and how `scripts/build-index.mjs` turns them into the catalog index.

## Key files
- `src/content/modules/<slug>.md` — one catalog asset (workshop, demo, reference architecture, case study). Filename = slug.
- `src/content/labs/NN-<name>.md` — ordered step of a workshop; linked via `module: <slug>`.
- `src/data/taxonomy.ts` — `CONVERSATIONS` (8, tiered Frontier/Core), `SOLUTION_AREAS` (CAIP, ABS, Security), `ASSET_TYPES`, helpers like `conversationById`.
- `scripts/build-index.mjs` — parses frontmatter (`front-matter` package) into `src/generated/catalog-index.json`.
- `scripts/build-index.test.mjs` — `node --test` checks (`npm run test:index`) asserting specific assets appear with expected metadata.

## Module frontmatter (snake_case in files → camelCase in index)
`title`, `slug`, `excerpt`, `level_range` (e.g. `"L100–L400"`), `duration_total`, `order` (default 999; sort key), `icon`, `color` (default `#0078d4`), `source_site`, `source_repo`, `conversations: [ids]`, `solution_areas: [CAIP|ABS|Security]`, `asset_type` (default `Workshop`; Workshop | Demo | Reference Architecture | Case Study), `products: [..]`, `draft: true`, `external_url` (draft/external assets link out to content hosted elsewhere).
Lists accept YAML arrays or comma-separated strings.

## Lab frontmatter
`title`, `module`, `excerpt`, `level` (number, e.g. 100), `duration`, `doc_type`, `persona`, `learning_path`, `nav_order` (labs sorted by it), `featured`, `report_issue`.

## How the index is built
- Labs sorted by `nav_order`; modules sorted by `order`. Each module gets `labSlugs` (labs whose `module` matches).
- `levels` = distinct lab levels if the module has labs; otherwise derived from `level_range` (accepts `L300`, `L100-L400`, en/em dashes; clipped to 100–500).
- Output shape: `{ modules, labs }`; unknown/missing fields fall back to defaults.

## Conventions
- Conversation ids come from `ConversationId` in `src/lib/types.ts` / `taxonomy.ts`; do not invent ids.
- Add a test in `scripts/build-index.test.mjs` when onboarding notable assets (existing tests follow that pattern).
- Templates and a guided walkthrough: `.github/skills/onboard-asset/` (see [onboarding-assets.md](onboarding-assets.md)).

## Gotchas
- Editing frontmatter does not change the UI until the index is regenerated (automatic on `dev`/`build`).
- `src/content/` currently has only `labs/` and `modules/`.
