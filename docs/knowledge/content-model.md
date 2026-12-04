# Content Model

Frontmatter schema, taxonomy and naming rules for catalog content under `src/content/`.

## Key files

- `src/content/modules/<slug>.md` — one per asset (catalog card + page body). Many assets exist (workshops with labs, demos, external links).
- `src/content/labs/<NN-name>.md` — optional ordered steps; filename prefix groups by asset (e.g. `01-`, `10-`, `20-`).
- `src/data/taxonomy.ts` — source of truth for valid ids.
- `scripts/build-index.mjs` — reads the frontmatter (see below).

## Asset (module) frontmatter

`title`, `slug` (must equal filename, kebab-case), `excerpt`, `level_range` (e.g. `"L400"`, `"L100–L400"`), `duration_total`, `order` (number; default 999), `color` (hex; default `#0078d4`), `icon`, `conversations` (list), `solution_areas` (list), `asset_type` (default `Workshop`), `products` (list), `draft` (bool), `external_url`, `source_site`, `source_repo`.

- Lists accept YAML arrays or comma-separated strings.
- With `external_url`, the page shows a link-out CTA and the card reads "External"; used for assets hosted elsewhere (e.g. `cloud-pki-certificates-as-the-key-to-a-private-company-portal.md` links to a GitHub Pages lab).
- `levels` are derived from the asset's labs; if it has none, from `level_range` (supported levels 100–500).

## Lab frontmatter

`title`, `module` (asset slug), `excerpt`, `level` (number), `duration`, `doc_type`, `persona`, `learning_path`, `nav_order` (sort key), `featured`, `report_issue`.

## Taxonomy (`src/data/taxonomy.ts`)

- Conversations — Frontier: `ai-flow-human-ambition`, `ubiquitous-innovation`, `amplify-intelligence`, `trusted-secure-platform`. Core: `ai-ready-productivity`, `agentify-processes`, `modernize-confidence`, `unified-data-ai-estate`.
- Solution areas: `CAIP`, `ABS`, `Security`.
- Asset types: `Workshop`, `Demo`, `Reference Architecture`, `Case Study`.
- Levels: 100–500.

## Gotchas

- Adding a conversation/solution area/asset type requires updating both `src/lib/types.ts` and `src/data/taxonomy.ts`; `src/lib/submit.ts` validates against the taxonomy.
- Unknown taxonomy values are not rejected by the index builder; use exact ids.
- Bodies may contain Mermaid blocks and raw HTML.
