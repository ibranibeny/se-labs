# Content model

Frontmatter schema, taxonomy vocabulary, and index-building rules for assets (`modules`) and labs.

## Key files
- `src/content/modules/<slug>.md` — one catalog asset per file (filename = slug).
- `src/content/labs/<NN-name>.md` — ordered steps for a workshop asset.
- `src/data/taxonomy.ts` — source of truth for valid ids (`CONVERSATIONS`, `SOLUTION_AREAS`, `ASSET_TYPES`, `LEVELS`).
- `scripts/build-index.mjs` — parses frontmatter; `scripts/build-index.test.mjs` — tests.

## Module frontmatter
`title`, `slug`, `excerpt`, `level_range` (e.g. `"L100–L400"`), `duration_total`, `order` (default 999; lower sorts first), `icon`, `color` (default `#0078d4`), `source_site`, `source_repo`, `conversations` (list), `solution_areas` (list), `asset_type` (default `Workshop`), `products` (list), `draft` (bool), `external_url`.
List fields accept a YAML list or a comma-separated string.

## Lab frontmatter
`title`, `module` (parent slug), `excerpt`, `level` (number), `duration`, `doc_type`, `persona`, `learning_path`, `nav_order` (labs are sorted by it), `featured`, `report_issue`.
Lab files are named with a numeric prefix per module group (e.g. `01-arc-overview.md`, `10-byom-overview.md`, `60-kaito-overview.md`).

## Taxonomy
- Conversations (8): Frontier — `ai-flow-human-ambition`, `ubiquitous-innovation`, `amplify-intelligence`, `trusted-secure-platform`; Core — `ai-ready-productivity`, `agentify-processes`, `modernize-confidence`, `unified-data-ai-estate`.
- Solution areas: `CAIP`, `ABS`, `Security`.
- Asset types: `Workshop`, `Demo`, `Reference Architecture`, `Case Study`.
- Levels: 100–500.

## Index rules
- Module `levels` are derived from its labs' `level` values; if no labs, they are derived from `level_range` (regex for `L###` or `L###-L###`, en/em dashes accepted).
- Output JSON is `{ modules, labs }`; modules sorted by `order`, labs by `navOrder`.
- A module's `labSlugs` come from labs whose `module` equals its slug.
- `draft` + `external_url` mark link-out assets (see `src/content/modules/fabric-nl2gql.md`).

## Gotchas
- Taxonomy ids are not validated by `build-index.mjs`; a typo silently yields an unfilterable value. Check against `src/data/taxonomy.ts` (`src/lib/submit.ts` validates for the submit flow).
- Add a new taxonomy value in both `src/lib/types.ts` and `src/data/taxonomy.ts`.
- Mermaid code fences and GFM are supported in bodies.
