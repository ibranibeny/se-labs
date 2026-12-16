# Content Model and Onboarding Assets

Frontmatter schema, taxonomy and rules for adding or re-tagging catalog assets and labs under `src/content/`.

## Key files

- `src/content/modules/<slug>.md` — one catalog asset (card + detail page); slug = filename.
- `src/content/labs/NN-<name>.md` — ordered step of a hands-on asset; numeric prefix groups steps by tens (e.g. `01–04` Arc, `10–14` BYOM, `60–62` KAITO).
- `src/data/taxonomy.ts` — source of truth for valid taxonomy ids.
- `.github/skills/onboard-asset/SKILL.md` and `templates/{asset,draft-asset,lab}.md` — guided onboarding and copy-paste templates.
- `scripts/build-index.mjs` — defines which fields are read and their defaults.

## Asset (module) frontmatter

`title`, `slug`, `excerpt`, `level_range` (e.g. `"L100–L400"`), `duration_total`, `order` (default 999; lower sorts first), `icon` (stored, not rendered), `color` (hex, default `#0078d4`), `source_site`, `source_repo`, `conversations` (list), `solution_areas` (list), `asset_type` (default `Workshop`), `products` (list), `draft` (bool), `external_url`.

- Lists accept YAML arrays or comma-separated strings.
- `conversations`: `ai-flow-human-ambition`, `ubiquitous-innovation`, `amplify-intelligence`, `trusted-secure-platform` (Frontier); `ai-ready-productivity`, `agentify-processes`, `modernize-confidence`, `unified-data-ai-estate` (Core).
- `solution_areas`: `CAIP`, `ABS`, `Security`. `asset_type`: `Workshop`, `Demo`, `Reference Architecture`, `Case Study`.
- Levels are 100–500. If an asset has labs, its levels are the distinct lab `level`s; otherwise they are derived from `level_range` (accepts `L100-L400`, en/em dashes, or a single level).

## Lab frontmatter

`title`, `module` (asset slug), `excerpt`, `level`, `duration`, `doc_type`, `persona`, `learning_path`, `nav_order` (labs are sorted by it), `featured`, `report_issue`. Labs are ordered globally by `nav_order`, then attached to their module.

## Draft / external assets

Set `draft: true` (Draft badge) and/or `external_url: "https://..."` (card footer "External ↗", detail page "Open the workshop ↗" CTA). These need no labs. Most newer modules (e.g. `fabric-nl2gql.md`, `chat-with-your-data.md`) are external links.

## How to add or re-tag

1. Create `src/content/modules/<slug>.md` (copy a template); optional labs with `module: <slug>`.
2. `npm run build:index` (or `npm run dev`), check the card and detail page, then `npm run build`.
3. Re-tagging = editing `conversations`/`solution_areas`/`asset_type`/`products` in the module file.
4. For catalog-visible external assets, add a case to `scripts/build-index.test.mjs` (existing tests assert title, type, duration, `externalUrl`, levels per slug) and run `npm run test:index`.

## Gotchas

- The index uses the filename as the slug, not the `slug` field; a mismatch breaks lab linkage and routes.
- Unknown taxonomy ids are not rejected by the index builder; they just won't match filters or labels (`conversationLabel` falls back to the id).
- Body Markdown is GFM with mermaid diagrams and highlighted code.
- `docs/superpowers/` holds historical specs/plans; not part of the knowledge base.
