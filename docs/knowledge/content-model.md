# Content Model

Frontmatter schema, taxonomy and naming conventions for assets (modules) and labs under `src/content/`.

## Key files

- `src/content/modules/<slug>.md` — one catalog asset per file; `<slug>` equals the filename.
- `src/content/labs/<NN>-<name>.md` — ordered lab steps; filename (without `.md`) is the lab slug. Numeric prefixes group an asset's labs (e.g. `01-`…`04-` Arc, `10-`…`14-` BYOM, `20-`, `30-`, … `70-`).
- `src/data/taxonomy.ts` — conversations (Frontier/Core tiers), solution areas, asset types, levels.
- `src/lib/types.ts` — `ModuleAsset`, `Lab`, `ConversationId`, `SolutionAreaId`, `AssetType`.
- `scripts/build-index.mjs` — the parser that defines what frontmatter is read.
- `.github/skills/onboard-asset/` — detailed guide plus templates (`asset.md`, `draft-asset.md`, `lab.md`).

## Module frontmatter (read by `build-index.mjs`)

`title`, `slug`, `excerpt`, `level_range` (e.g. `"L100–L400"`), `duration_total`, `order` (number, default 999; catalog sort), `icon`, `color` (hex, default `#0078d4`), `source_site`, `source_repo`, `conversations` (list), `solution_areas` (list), `asset_type` (default `Workshop`), `products` (list), `draft` (bool), `external_url`.

- List fields accept YAML lists or comma-separated strings.
- Valid conversation ids: `ai-flow-human-ambition`, `ubiquitous-innovation`, `amplify-intelligence`, `trusted-secure-platform` (Frontier); `ai-ready-productivity`, `agentify-processes`, `modernize-confidence`, `unified-data-ai-estate` (Core).
- Solution areas: `CAIP`, `ABS`, `Security`. Asset types: `Workshop`, `Demo`, `Reference Architecture`, `Case Study`.

## Lab frontmatter

`title`, `module` (parent slug), `excerpt`, `level` (number), `duration`, `doc_type`, `persona`, `learning_path`, `nav_order` (global sort), `featured`, `report_issue`. Labs inherit the asset's taxonomy; don't repeat it.

## Levels

Supported levels are 100–500. An asset's `levels` are the distinct lab `level`s; if it has no labs, they are derived from `level_range` (accepts `L100-L300`, en/em dashes, single `L300`).

## Draft / external assets

`draft: true` shows a Draft badge; `external_url` shows an "Open the workshop ↗" CTA and an "External ↗" card footer. These assets have no in-repo labs.

## Gotchas

- Frontmatter values that contain colons must be quoted.
- `build-index.mjs` does not validate taxonomy ids; the Submit flow (`src/lib/submit.ts`) does. Check ids against `taxonomy.ts` yourself.
- Only `modules/` and `labs/` exist under `src/content/`.
- Index tests live in `scripts/build-index.test.mjs` (`npm run test:index`); they assert specific assets in the regenerated index, so renaming or removing those assets breaks tests.
