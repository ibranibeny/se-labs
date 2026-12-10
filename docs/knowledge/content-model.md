# Content Model

Markdown + YAML frontmatter schema for assets (modules) and labs, and the index builder that consumes it.

## Key files
- `src/content/modules/<slug>.md` — one catalog asset per file.
- `src/content/labs/<NN-slug>.md` — optional ordered steps; numeric prefix by convention (e.g. `01-arc-overview.md`, `10-…` per workshop group).
- `scripts/build-index.mjs` — builds `src/generated/catalog-index.json` (do not hand-edit).
- `scripts/build-index.test.mjs` — `node:test` tests that run the builder and assert on the JSON.
- `src/data/taxonomy.ts` — valid ids. `.github/skills/onboard-asset/` — guided walkthrough and templates.

## Module frontmatter (read by build-index)
`title`, `excerpt`, `level_range` (e.g. `"L300–L400"`), `duration_total`, `order` (default 999; sort key), `icon`, `color` (default `#0078d4`), `source_site`, `source_repo`, `conversations` (list), `solution_areas` (`CAIP`|`ABS`|`Security`), `asset_type` (default `Workshop`; `Workshop`|`Demo`|`Reference Architecture`|`Case Study`), `products` (list), `draft` (bool), `external_url` (draft assets link to content hosted elsewhere).
The slug is the **filename**, not the `slug:` field.

## Lab frontmatter
`title`, `module` (module slug), `excerpt`, `level` (number), `duration`, `doc_type`, `persona`, `learning_path`, `nav_order` (sort key), `featured`, `report_issue`.

## How it works
- `npm run build:index` (also `predev`/`prebuild`) parses every `.md` in both dirs, writes `{ modules, labs }` to the JSON; labs sorted by `nav_order`, modules by `order`.
- Each module gets `labSlugs` from labs whose `module` equals its slug.
- `levels`: distinct positive lab levels if any labs exist; otherwise derived from `level_range` (matches `L300`, `L200-L400`, en/em dashes; filters to 100–500).
- List fields accept YAML lists or comma-separated strings.
- Markdown bodies may contain raw HTML and Mermaid; `kramdown` `markdown="…"` attributes are stripped at render.

## Conventions
- Kebab-case slugs; ids in `conversations`/`solution_areas`/`asset_type` must match `taxonomy.ts` exactly.
- Test with `npm run test:index`.

## Gotchas
- `src/content/` currently contains only `modules/` and `labs/`.
- Unknown taxonomy ids are not validated by the build script; only `/submit` validates (`src/lib/submit.ts`).
- Commit the regenerated `src/generated/catalog-index.json` when content changes (it is checked in).
