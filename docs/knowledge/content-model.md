# Content Model

Frontmatter schema, taxonomy and naming conventions for assets (modules) and labs under `src/content/`.

## Key files

- `src/content/modules/<slug>.md` — one catalog asset per file (slug = filename without `.md`).
- `src/content/labs/<NN>-<name>.md` — ordered steps of a workshop asset (numeric prefix groups by module, e.g. `01-`..`04-` Azure Arc, `10-` BYOM).
- `src/data/taxonomy.ts` — valid ids (source of truth); `src/lib/types.ts` — types.
- `scripts/build-index.mjs` — the parser that defines which fields are read.

## Module frontmatter (read by build-index)

`title`, `excerpt`, `level_range` (e.g. `"L300–L400"`), `duration_total`, `order` (default 999; sort key), `icon` (FontAwesome class), `color` (default `#0078d4`), `source_site`, `source_repo`, `conversations` (list), `solution_areas` (list), `asset_type` (default `Workshop`), `products` (list), `draft` (bool), `external_url`.
List fields accept YAML arrays or comma-separated strings.

## Lab frontmatter

`title`, `module` (module slug), `excerpt`, `level` (number), `duration`, `doc_type`, `persona`, `learning_path`, `nav_order` (labs sorted by it), `featured` (bool), `report_issue` (URL).

## Taxonomy (src/data/taxonomy.ts)

- Conversations — Frontier: `ai-flow-human-ambition`, `ubiquitous-innovation`, `amplify-intelligence`, `trusted-secure-platform`; Core: `ai-ready-productivity`, `agentify-processes`, `modernize-confidence`, `unified-data-ai-estate`.
- Solution areas: `CAIP`, `ABS`, `Security`.
- Asset types: `Workshop`, `Demo`, `Reference Architecture`, `Case Study`.
- Levels: 100, 200, 300, 400, 500.

## Derived data

- A module's `levels` = distinct lab levels (>0); if it has no labs, derived from `level_range` (accepts `L300–L400`, `300-400`, single `L200`; en/em dashes normalized) clamped to supported levels.
- `labSlugs` = labs whose `module` equals the module slug.

## Conventions and gotchas

- Draft assets (`draft: true`) show a Draft badge; with `external_url` the detail page links out to the live content.
- Unknown taxonomy ids are not validated by the index builder; use ids from `taxonomy.ts` exactly.
- Frontmatter keys are snake_case in Markdown, camelCase in the generated JSON.
- Tests in `scripts/build-index.test.mjs` (`npm run test:index`) rebuild the index and assert module fields.
- See [onboarding-assets.md](onboarding-assets.md) for the workflow of adding assets.
