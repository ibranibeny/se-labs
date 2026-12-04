# Content Model

Frontmatter schema, naming, and index generation for assets (modules) and labs under `src/content/`.

## Key files

- `src/content/modules/<slug>.md` — one catalog asset per file (about 34 today).
- `src/content/labs/NN-<name>.md` — ordered step files belonging to a module (numeric prefix groups by asset, e.g. `01-`..`04-` Azure Arc, `10-`..`14-` BYOM).
- `scripts/build-index.mjs` — the parser; defines which keys are read and defaults.
- `src/data/taxonomy.ts` — valid ids for conversations, solution areas, asset types.
- `.github/skills/onboard-asset/templates/` — `asset.md`, `draft-asset.md`, `lab.md`.

## Module frontmatter (read by build-index.mjs)

`title`, `slug` (should equal filename), `excerpt`, `level_range` (e.g. `"L100–L400"`), `duration_total`, `order` (default 999; sort key), `icon`, `color` (default `#0078d4`), `source_site`, `source_repo`, `conversations` (list), `solution_areas` (list), `asset_type` (default `Workshop`), `products` (list), `draft` (bool), `external_url`.

Lists accept YAML arrays or comma-separated strings. Slug in the index comes from the filename, not the `slug` field.

## Lab frontmatter

`title`, `module` (parent slug — this links the lab), `excerpt`, `level` (number), `duration`, `doc_type` (Concept / Build lab / How-to), `persona`, `learning_path`, `nav_order` (global sort; drives prev/next), `featured`, `report_issue`.

## Taxonomy values

- Conversations — Frontier: `ai-flow-human-ambition`, `ubiquitous-innovation`, `amplify-intelligence`, `trusted-secure-platform`. Core: `ai-ready-productivity`, `agentify-processes`, `modernize-confidence`, `unified-data-ai-estate`.
- Solution areas: `CAIP`, `ABS`, `Security`.
- Asset types: `Workshop`, `Demo`, `Reference Architecture`, `Case Study`.
- Levels: 100–500.

## Conventions

- Draft/external assets: `draft: true` + `external_url`, short body, no labs.
- Body is GitHub-flavored Markdown; ` ```mermaid ` fences are rendered by `src/components/Mermaid.tsx`, code is highlighted.
- `products` are free-form and power the Product filter; keep spelling consistent across assets.

## Gotchas

- Unknown conversation/solution-area ids are not validated by `build-index.mjs`; the card just won't match/label correctly. Check against `taxonomy.ts`.
- Labs with a `module` that matches no module are indexed but not shown under any asset.
- `scripts/build-index.test.mjs` asserts specific modules exist in the generated index (slug-specific tests); deleting or renaming those modules breaks `npm run test:index`.
- Only `labs/` and `modules/` exist under `src/content/`.
