# Content Model

Frontmatter schema, taxonomy and conventions for catalog content under `src/content/`.

## Key files
- `src/content/modules/<slug>.md` — one file per asset (catalog card + detail body).
- `src/content/labs/NN-<name>.md` — optional ordered steps for a hands-on asset (numeric prefix groups by asset, e.g. `01-`..`04-` Azure Arc, `10-` BYOM, `60-` KAITO).
- `src/data/taxonomy.ts` — source of truth for valid ids; `src/lib/types.ts` — matching TS types.
- `scripts/build-index.mjs` — maps snake_case frontmatter to camelCase index fields.

## Asset (module) frontmatter
`title`, `slug` (must equal filename, kebab-case), `excerpt`, `level_range` (e.g. `"L100–L400"`), `duration_total`, `order` (default 999; lower first), `icon`, `color` (default `#0078d4`), `source_site`, `source_repo`, `conversations` (list), `solution_areas` (list), `asset_type` (default `Workshop`), `products` (list), `draft` (bool), `external_url`.

## Lab frontmatter
`title`, `module` (asset slug), `excerpt`, `level` (number), `duration`, `doc_type`, `persona`, `learning_path`, `nav_order` (sort key), `featured`, `report_issue`. Labs are linked to assets by `module === slug` and sorted by `nav_order`.

## Taxonomy (`src/data/taxonomy.ts`)
- Conversations — Frontier: `ai-flow-human-ambition`, `ubiquitous-innovation`, `amplify-intelligence`, `trusted-secure-platform`; Core: `ai-ready-productivity`, `agentify-processes`, `modernize-confidence`, `unified-data-ai-estate`.
- Solution areas: `CAIP`, `ABS`, `Security`.
- Asset types: `Workshop`, `Demo`, `Reference Architecture`, `Case Study`.
- Levels: 100, 200, 300, 400, 500.

## Derived values
- Asset `levels` = distinct lab levels; if no labs, derived from `level_range` (accepts `L100–L400`, `200`, en/em dashes; clamped to supported levels).
- Lists accept YAML arrays or comma-separated strings.
- Missing/invalid fields fall back to defaults silently — no schema validation errors.

## Conventions
- Bodies are GitHub-flavoured Markdown; ```` ```mermaid ```` fences and highlighted code are supported.
- Draft/external assets set `draft: true` + `external_url` and have no labs (many existing modules do this).
- `scripts/build-index.test.mjs` (`npm run test:index`) asserts specific assets are indexed correctly; adding notable assets often adds a test there.

## Gotchas
- A slug/filename mismatch or wrong taxonomy id is not caught at build; the card just filters wrong. Check against `taxonomy.ts`.
