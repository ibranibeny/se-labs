# Architecture

How the SE Asset Portal (a statically exported Next.js catalog of Major Growth SE assets) is structured and how data flows from Markdown to pages.

## Key files

- `package.json` — scripts; stack: Next 15 (App Router), React 19, TypeScript, Tailwind v4, react-markdown, mermaid, highlight.js.
- `next.config.mjs` — `output: 'export'`, unoptimized images, `basePath` only when `DEPLOY_TARGET=gh-pages`.
- `scripts/build-index.mjs` — reads frontmatter, writes `src/generated/catalog-index.json`.
- `src/lib/catalog.ts` — turns the generated index into typed `modules`/`labs`/`assets`; `getModule`, `getLab`, `allProducts`.
- `src/lib/body.ts` — server-only loader of Markdown bodies (`loadModuleBody`, `loadLabBody`); strips frontmatter and `markdown="..."` attributes; returns `''` on read errors.
- `src/lib/types.ts` — `ModuleAsset`, `Lab`, `ConversationId`, `SolutionAreaId`, `AssetType`, `Tier`.
- `src/data/taxonomy.ts` — GTM vocabulary (`CONVERSATIONS`, `SOLUTION_AREAS`, `ASSET_TYPES`, `LEVELS`) and lookup maps.
- `src/lib/filters.ts`, `src/hooks/useCatalogFilters.ts` — faceted filtering and URL sync.
- `src/app/`: `page.tsx` (catalog, wraps `CatalogClient` in Suspense), `modules/[slug]/page.tsx`, `labs/[slug]/page.tsx`, `submit/page.tsx`, `layout.tsx`, `not-found.tsx`, `globals.css`.
- `src/components/` — `CatalogClient`, `FilterSidebar`, `AssetCard`, `SearchBox`, `Markdown`, `Mermaid`, `Badge`, `FloatNav`, `SiteHeader`, `SubmitForm`.

## How it works

1. `predev`/`prebuild` run `node scripts/build-index.mjs`, producing a metadata-only index (no bodies).
2. The catalog landing imports only that index (via `src/lib/catalog.ts`), so the client bundle stays small.
3. Detail pages (`modules/[slug]`, `labs/[slug]`) use `generateStaticParams` and read the Markdown body on the server at build time.
4. Every catalog card is a "module"; `assets === modules`. A module's labs are the lab files whose `module` equals its slug.
5. Filtering (`src/lib/filters.ts`): AND across facets (conversation, solution area, asset type, level, product), OR within a facet. Free-text search matches title, excerpt, asset type, products, and lab titles/excerpts. `countFor` ignores the facet being counted so sibling counts stay useful.
6. Filter state lives in query params `q`, `conversation`, `solution`, `type`, `level`, `product` (comma-separated), per `useCatalogFilters.ts`.

## Conventions

- Use the `@/` import alias (e.g. `@/lib/catalog`) in `src/app` code.
- Server-only code (`body.ts`, uses `node:fs`) must not be imported by client components.
- No server actions, route handlers or middleware: the site must stay statically exportable.

## Gotchas

- `src/generated/catalog-index.json` is committed but auto-generated; never hand-edit. Run `npm run build:index` after content changes.
- Frontmatter keys are snake_case in Markdown and camelCase in the index (e.g. `level_range` → `levelRange`, `asset_type` → `assetType`, `nav_order` → `navOrder`).
- Content bodies are not validated at build; a missing file just renders an empty body.
