# Content Model

Front-matter fields and taxonomy conventions for assets and labs under `src/content/`.

## Key files
- `src/content/modules/<slug>.md` — one catalog asset per file.
- `src/content/labs/<NN>-<name>.md` — optional workshop steps associated with a module.
- `scripts/build-index.mjs` — parser, defaults, sorting and field mapping.
- `src/data/taxonomy.ts` — taxonomy IDs and display values.

## Module front matter
Fields include `title`, `slug`, `excerpt`, `level_range`, `duration_total`, `order`, `icon`, `color`, `source_site`, `source_repo`, `conversations`, `solution_areas`, `asset_type`, `products`, `draft` and `external_url`. Use a filename matching the slug: the builder derives the actual index slug from the filename rather than the front-matter value.

The builder maps snake_case names to camelCase, defaults `order` to 999, `color` to `#0078d4` and `asset_type` to `Workshop`, and sorts modules by ascending order. List fields accept YAML lists or comma-separated strings. Levels come from associated lab levels, or from `level_range` if there are no positive lab levels; ranges support 100–500, an optional `L` prefix, and en/em dashes.

## Lab front matter
Fields include `title`, `module` (parent slug), `excerpt`, `level`, `duration`, `doc_type`, `persona`, `learning_path`, `nav_order`, `featured` and `report_issue`. The builder sorts labs by `nav_order`; module pages and lab navigation use the resulting order.

Lab filenames are `<NN>-<name>.md`, with numbers grouped by parent asset. The filename without `.md` is the `/labs/<slug>` route. Taxonomy is set on the parent module, not on labs.

## Taxonomy
- Conversations: `ai-flow-human-ambition`, `ubiquitous-innovation`, `amplify-intelligence`, `trusted-secure-platform`, `ai-ready-productivity`, `agentify-processes`, `modernize-confidence`, `unified-data-ai-estate`.
- Solution areas: `CAIP`, `ABS`, `Security`. Asset types: `Workshop`, `Demo`, `Reference Architecture`, `Case Study`. Levels: 100–500.
- Product tags are free-form; reuse existing spelling to avoid duplicate filter values.

## Conventions and gotchas
- External assets can set `external_url`; `draft: true` adds a Draft badge. An external asset need not be a draft.
- Quote strings containing colons. The index builder reads `.md` files directly in the modules and labs directories and does not validate taxonomy IDs; unknown conversation, solution area or asset type values get no badge.
- `icon` is stored but not rendered on cards or module pages.
- `scripts/build-index.test.mjs` contains asset-specific regression assertions; update relevant assertions when changing those assets.
