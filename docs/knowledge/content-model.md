# Content Model

Frontmatter schema, taxonomy, and index generation for catalog content under `src/content/`.

## Key files

- `src/content/modules/<slug>.md` — one catalog asset per file.
- `src/content/labs/<NN>-<name>.md` — ordered hands-on steps belonging to a module.
- `src/data/taxonomy.ts` and `src/lib/types.ts` — valid taxonomy ids and types.
- `scripts/build-index.mjs` — parses frontmatter into `src/generated/catalog-index.json`.
- `scripts/build-index.test.mjs` — `node:test` assertions on the generated index for specific assets.

## Module frontmatter (read by `build-index.mjs`)

`title`, `slug` (must equal filename), `excerpt`, `level_range` (e.g. `"L100–L400"`), `duration_total`, `order` (default 999; catalog sort), `icon`, `color` (default `#0078d4`), `source_site`, `source_repo`, `conversations` (list), `solution_areas` (list), `asset_type` (default `Workshop`), `products` (list), `draft` (bool), `external_url`.

Lists may be YAML flow lists or comma-separated strings.

## Lab frontmatter

`title`, `module` (parent slug — this links the lab), `excerpt`, `level` (number), `duration`, `doc_type` (`Concept` | `Build lab` | `How-to`), `persona`, `learning_path`, `nav_order` (global sort; drives prev/next), `featured`, `report_issue`. Lab files are named with numeric prefixes grouped by module (01–04 Arc, 10–14 BYOM, 20–23 resiliency, 30–33 App Insights, 40–43 network security, 50–52 Spec Kit, 60–62 KAITO, 70–74 SQL log analysis).

## Taxonomy (`src/data/taxonomy.ts`)

- Conversations — Frontier: `ai-flow-human-ambition`, `ubiquitous-innovation`, `amplify-intelligence`, `trusted-secure-platform`. Core: `ai-ready-productivity`, `agentify-processes`, `modernize-confidence`, `unified-data-ai-estate`.
- Solution areas: `CAIP`, `ABS`, `Security`.
- Asset types: `Workshop`, `Demo`, `Reference Architecture`, `Case Study`.
- Levels: 100–500.

## Index generation

- Labs sorted by `nav_order`; modules sorted by `order`.
- Module `levels` = distinct lab levels if it has labs, else derived from `level_range` (regex `L?###` or range, filtered to 100–500).
- `draft` and `external_url` pass through; external assets show an "External ↗" footer and an open-workshop CTA.

## Conventions

- Quote frontmatter strings containing colons.
- Draft/external assets have `external_url` and no in-repo labs.
- Add a test to `scripts/build-index.test.mjs` only when asserting specific index output for an asset.

## Gotchas

- The `build-index` script does not validate taxonomy ids; typos silently produce unmatched filters. Check against `taxonomy.ts`.
- `docs/superpowers/` holds historical plans/specs, not part of the app.
