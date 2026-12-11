# Content Model

Frontmatter schema, naming conventions and GTM taxonomy for catalog content under `src/content/`.

## Key files

- `src/content/modules/<slug>.md` — one catalog asset (card + detail page).
- `src/content/labs/NN-<name>.md` — optional ordered steps linked to an asset via `module: <slug>`.
- `src/data/taxonomy.ts` — source of truth for valid taxonomy ids; `src/lib/types.ts` holds the matching TS unions.
- `scripts/build-index.mjs` — defines which frontmatter keys are read and their defaults.

## Asset (module) frontmatter

`title`, `slug` (must match filename), `excerpt`, `level_range` (e.g. `"L100–L400"`), `duration_total`, `order` (default 999; ascending sort), `icon` (not rendered), `color` (hex, default `#0078d4`), `source_site`, `source_repo`, `conversations`, `solution_areas`, `asset_type` (default `Workshop`), `products`, `draft` (bool), `external_url`. List fields accept YAML lists or comma-separated strings.

Levels for an asset are derived from its labs' numeric `level`; if it has no labs they are derived from `level_range` (100–500 only).

## Lab frontmatter

`title`, `module`, `excerpt`, `level`, `duration`, `doc_type` (e.g. `Concept`, `Build lab`, `How-to`), `persona`, `learning_path`, `nav_order` (global sort; drives prev/next), `featured`, `report_issue`. Labs inherit taxonomy from their asset.

## Taxonomy (`src/data/taxonomy.ts`)

- Conversations — Frontier: `ai-flow-human-ambition`, `ubiquitous-innovation`, `amplify-intelligence`, `trusted-secure-platform`; Core: `ai-ready-productivity`, `agentify-processes`, `modernize-confidence`, `unified-data-ai-estate`.
- Solution areas: `CAIP`, `ABS`, `Security`.
- Asset types: `Workshop`, `Demo`, `Reference Architecture`, `Case Study`.
- Levels: 100–500. Products: free-form tags.

## Draft / external assets

`draft: true` shows a Draft badge; `external_url` adds an outbound CTA on the detail page (`src/app/modules/[slug]/page.tsx`). These assets typically have no in-repo labs.

## Conventions

- Lab filenames are numeric-prefixed per workshop (e.g. `01-`..`04-` Arc, `10-` BYOM, `20-` resiliency, `70-` SQL analysis).
- Quote frontmatter strings containing colons.
- Bodies are GitHub-flavored Markdown; mermaid blocks and highlighted code are supported.

## Gotchas

- Unknown taxonomy ids are not rejected by the index builder; check against `taxonomy.ts` manually (the `/submit` flow does validate).
- `src/content/` currently contains only `modules/` and `labs/`; the builder reads only those.
