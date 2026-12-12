# Content Model

Frontmatter schema, taxonomy and naming conventions for assets (modules) and labs under `src/content/`.

## Key files

- `src/content/modules/<slug>.md` — one catalog asset (card + detail page). Filename = `slug`.
- `src/content/labs/NN-<name>.md` — ordered steps of a hands-on asset (numeric prefix groups by asset, e.g. `01-`..`04-` for `azure-arc`, `10-`.. for BYOM).
- `src/data/taxonomy.ts` — source of truth for valid conversation, solution-area and asset-type ids.
- `scripts/build-index.mjs` — the parser; defines which frontmatter fields are read and defaults.
- `.github/skills/onboard-asset/` — `SKILL.md` and templates (`asset.md`, `draft-asset.md`, `lab.md`).

## Module frontmatter (snake_case in files → camelCase in index)

`title`, `slug`, `excerpt`, `level_range` (e.g. `"L100–L400"`), `duration_total`, `order` (default 999; ascending sort), `icon`, `color` (default `#0078d4`), `source_site`, `source_repo`, `conversations` (list), `solution_areas` (list), `asset_type` (default `Workshop`), `products` (list), `draft` (bool), `external_url`.

List fields accept a YAML list or a comma-separated string (`arr()` in the builder).

## Lab frontmatter

`title`, `module` (parent slug), `excerpt`, `level` (100–500), `duration`, `doc_type` (Concept / Build lab / How-to), `persona`, `learning_path`, `nav_order` (global sort), `featured`, `report_issue`.

## Taxonomy (from `src/data/taxonomy.ts` / `src/lib/types.ts`)

- Conversations — Frontier: `ai-flow-human-ambition`, `ubiquitous-innovation`, `amplify-intelligence`, `trusted-secure-platform`. Core: `ai-ready-productivity`, `agentify-processes`, `modernize-confidence`, `unified-data-ai-estate`.
- Solution areas: `CAIP`, `ABS`, `Security`.
- Asset types: `Workshop`, `Demo`, `Reference Architecture`, `Case Study`.
- Levels: 100–500.

## Draft / external assets

Set `draft: true` and `external_url` for assets whose content lives elsewhere: card shows a Draft badge and `External ↗` footer, detail page shows an open-link CTA. No labs required. Many modules in `src/content/modules/` are such link-outs.

## Conventions

- Body is GitHub-flavored Markdown with ```` ```mermaid ```` diagrams and highlighted code; raw HTML is allowed (rehype-raw).
- Use only taxonomy ids from `taxonomy.ts`; unknown ids are not validated by the index builder (only by the submit flow).
- `scripts/build-index.test.mjs` asserts the shape of specific modules in the generated index; add a test when an asset needs a guaranteed shape.

## Gotchas

- `src/content/` currently contains only `labs/` and `modules/`.
- Adding a taxonomy value requires editing `taxonomy.ts` and, for a new id, the union types in `src/lib/types.ts`.
- A lab whose `module` matches no module slug is indexed but not attached to any asset.
