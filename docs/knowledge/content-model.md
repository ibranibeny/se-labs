# Content Model

Front-matter schema and conventions for assets (modules) and labs under `src/content/`.

## Key files
- `src/content/modules/<slug>.md` — one catalog asset per file (workshop, demo, reference architecture, case study).
- `src/content/labs/<NN>-<name>.md` — optional ordered steps of a workshop; numeric prefix groups by module (e.g. 01–04 Arc, 10–14 BYOM).
- `scripts/build-index.mjs` — authoritative parser (defaults and field mapping).
- `src/data/taxonomy.ts` — valid taxonomy ids.

## Module front matter (snake_case → camelCase in the index)
`title`, `slug` (must equal filename), `excerpt`, `level_range` (e.g. `"L100–L400"`), `duration_total`, `order` (default 999; ascending sort), `icon` (unused in rendering), `color` (default `#0078d4`), `source_site`, `source_repo`, `conversations` (list), `solution_areas` (list), `asset_type` (default `Workshop`), `products` (list), `draft` (bool), `external_url`.
- List fields accept YAML lists or comma-separated strings.
- `levels` are derived from the module's labs' `level`; if it has none, from `level_range` (supports 100–500, `L` prefix, en/em dashes).

## Lab front matter
`title`, `module` (parent slug), `excerpt`, `level`, `duration`, `doc_type`, `persona`, `learning_path`, `nav_order` (global sort; drives prev/next), `featured`, `report_issue`. Labs inherit module taxonomy.

## Taxonomy values
- Conversations: `ai-flow-human-ambition`, `ubiquitous-innovation`, `amplify-intelligence`, `trusted-secure-platform` (Frontier); `ai-ready-productivity`, `agentify-processes`, `modernize-confidence`, `unified-data-ai-estate` (Core).
- Solution areas: `CAIP`, `ABS`, `Security`. Asset types: `Workshop`, `Demo`, `Reference Architecture`, `Case Study`. Levels: 100–500.

## Conventions
- External/link-out assets set `external_url` (card footer shows External ↗); `draft: true` adds a Draft badge. Non-draft external assets are allowed (e.g. `chat-with-your-data.md`).
- Quote strings containing colons; flow-style lists are fine.

## Gotchas
- Build index only reads `*.md` directly in `modules/` and `labs/`; there are no `plans/` or `specs/` directories currently.
- Invalid taxonomy ids are not rejected by the index builder; only the submit form validates them.
- `scripts/build-index.test.mjs` (`npm run test:index`) asserts specific modules' fields (tests per external asset, e.g. Chat with Your Data); update when changing those assets.
