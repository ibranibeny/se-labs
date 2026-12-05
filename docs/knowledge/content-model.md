# Content Model

Frontmatter schema, naming and taxonomy for catalog assets (`src/content/modules`) and labs (`src/content/labs`).

## Key files

- `src/content/modules/<slug>.md` — one catalog asset (card + detail page). Filename is the slug (`build-index.mjs` derives slug from the filename).
- `src/content/labs/NN-<name>.md` — ordered hands-on steps belonging to a module (numeric prefix groups per module, e.g. `01-`..`04-` Azure Arc, `10-` BYOM, `60-` KAITO).
- `src/data/taxonomy.ts` — valid ids for conversations (8, tiers Frontier/Core), solution areas, asset types.
- `scripts/build-index.mjs` — authoritative parser of the fields below.

## Module frontmatter (snake_case in files → camelCase in index)

`title`, `slug`, `excerpt`, `level_range` (e.g. `"L100–L400"`), `duration_total`, `order` (default 999; sorts cards), `icon` (Font Awesome class), `color` (hex, default `#0078d4`), `source_site`, `source_repo`, `conversations` (list of ids), `solution_areas` (`CAIP` | `ABS` | `Security`), `asset_type` (`Workshop` default | `Demo` | `Reference Architecture` | `Case Study`), `products` (list), `draft` (bool → Draft badge), `external_url` (link-out CTA; card footer shows External).

List fields accept YAML lists or comma-separated strings.

## Lab frontmatter

`title`, `module` (module slug), `excerpt`, `level` (number), `duration`, `doc_type`, `persona`, `learning_path`, `nav_order` (labs sorted by it), `featured`, `report_issue`.

## Derived values

- A module's `levels` = distinct lab `level`s (>0); if it has no labs, derived from `level_range` (e.g. `L300–L400` → `[300, 400]`; supported 100–500).
- `labSlugs` = labs whose `module` equals the module slug.

## Conventions

- Valid conversation ids: `ai-flow-human-ambition`, `ubiquitous-innovation`, `amplify-intelligence`, `trusted-secure-platform` (Frontier); `ai-ready-productivity`, `agentify-processes`, `modernize-confidence`, `unified-data-ai-estate` (Core). Check `src/data/taxonomy.ts` before using.
- External/draft assets have no labs; the body is a short overview plus a link out. Templates: `.github/skills/onboard-asset/templates/{asset,draft-asset,lab}.md`.

## Gotchas

- Unknown taxonomy ids are not rejected by the index builder; they just won't match filters.
- Labs whose `module` doesn't match an existing module slug are silently orphaned.
- `scripts/build-index.test.mjs` asserts exact fields (levels, products, URLs) of specific assets; changing those assets' frontmatter can break tests (`npm run test:index`).
- `docs/superpowers/` holds plans/specs unrelated to site content.
