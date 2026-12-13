# Content Model

Front-matter schema, taxonomy, and naming rules for catalog content under `src/content/`.

## Key files
- `src/content/modules/<slug>.md` – one asset (catalog card) per file.
- `src/content/labs/<NN-name>.md` – optional ordered steps (filenames numbered, e.g. `01-arc-overview.md`).
- `src/data/taxonomy.ts` – valid ids; `src/lib/types.ts` – types.
- `scripts/build-index.mjs` – the parser that defines which fields are read.
- `.github/skills/onboard-asset/` (`SKILL.md`, `templates/asset.md`, `draft-asset.md`, `lab.md`) – authoring guide.

## Module (asset) front matter
`title`, `slug` (must equal filename), `excerpt`, `level_range` (e.g. `L100–L400`), `duration_total`, `order` (sort, default 999), `icon`, `color` (hex, default `#0078d4`), `source_site`, `source_repo`, `conversations` (list), `solution_areas` (list), `asset_type` (default `Workshop`), `products` (list), `draft` (bool), `external_url`.
Lists accept YAML lists or comma-separated strings.

## Lab front matter
`title`, `module` (parent slug), `excerpt`, `level` (number), `duration`, `doc_type`, `persona`, `learning_path`, `nav_order` (global sort; drives prev/next), `featured`, `report_issue`. Labs inherit the asset's taxonomy; do not repeat it.

## Taxonomy (`src/data/taxonomy.ts`)
- Conversations – Frontier: `ai-flow-human-ambition`, `ubiquitous-innovation`, `amplify-intelligence`, `trusted-secure-platform`; Core: `ai-ready-productivity`, `agentify-processes`, `modernize-confidence`, `unified-data-ai-estate`.
- Solution areas: `CAIP`, `ABS`, `Security`.
- Asset types: `Workshop`, `Demo`, `Reference Architecture`, `Case Study`.
- Levels: 100–500.

## Conventions
- Slugs are kebab-case. Quote YAML strings containing colons.
- Module `levels` = distinct lab levels if labs exist, otherwise derived from `level_range`.
- Draft/external assets set `draft: true` and `external_url`; card shows Draft badge and "External ↗".

## Gotchas
- Adding a new conversation/area/type requires editing `taxonomy.ts` and `types.ts`, not just content.
- Body is GitHub-flavored Markdown; kramdown `markdown="..."` attributes are stripped by `body.ts`.
