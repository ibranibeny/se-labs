# Architecture

Overview of the Next.js static catalog app (Major Growth SE Asset Portal) and how its source is organised.

## Key files

- `package.json` — scripts: `dev` (port 3001), `build`, `start`, `typecheck`, `build:index`, `test:index`. `predev`/`prebuild` hooks run `scripts/build-index.mjs`.
- `next.config.mjs` — `output: 'export'` (static site into `out/`), unoptimized images; `basePath`/`assetPrefix` `/se-labs` only when `DEPLOY_TARGET=gh-pages`.
- `src/app/` — App Router: `page.tsx` (catalog, wraps `CatalogClient` in `Suspense`), `modules/[slug]/page.tsx` (asset detail), `labs/[slug]/page.tsx` (lab step), `submit/page.tsx`, `layout.tsx`, `not-found.tsx`.
- `src/components/` — `CatalogClient`, `FilterSidebar`, `SearchBox`, `AssetCard`, `Badge`, `SiteHeader`, `FloatNav`, `Markdown` (react-markdown + remark-gfm + rehype-raw/slug/highlight), `Mermaid`, `SubmitForm`.
- `src/lib/` — `types.ts` (domain types), `catalog.ts` (typed catalog from generated index), `filters.ts` (faceted filtering and counts), `body.ts` (server-side Markdown body loading), `submit.ts` (submission validation/rendering).
- `src/hooks/useCatalogFilters.ts` — filter state synced to the URL query string.
- `src/data/taxonomy.ts` — GTM vocabulary (see [content-model.md](content-model.md)).
- `src/generated/catalog-index.json` — generated metadata index; do not hand-edit.

## How it works

1. `scripts/build-index.mjs` parses frontmatter of `src/content/modules/*.md` and `src/content/labs/*.md` into `catalog-index.json` (metadata only, no bodies).
2. `src/lib/catalog.ts` imports that JSON, maps raw records to `ModuleAsset`/`Lab` and joins labs to modules via `labSlugs`. It exports `modules`, `assets` (same list), `labs`, `getModule`, `getLab`, `allProducts`.
3. The catalog landing loads only the index. Detail pages are statically generated (`generateStaticParams`) and read the Markdown body from disk at build time via `src/lib/body.ts` (strips frontmatter, removes `markdown="..."` attributes).
4. Filters (`src/lib/filters.ts`): AND across facets, OR within a facet; facets are conversations, solution areas, asset types, levels, products plus free-text `q`. State lives in the URL query string via `useCatalogFilters` (`router.replace`, no scroll).

## Conventions

- No server actions, route handlers or middleware: everything must be pre-renderable for static export.
- Server-only code (`body.ts`, uses `node:fs`) is called only from Server Components.

## Gotchas

- Adding a field to asset frontmatter requires changes in three places: `scripts/build-index.mjs`, `RawModule` + mapping in `src/lib/catalog.ts`, and `src/lib/types.ts`.
- Because of the `/se-labs` base path on Pages, use Next's `Link`/basePath-aware handling rather than hard-coded absolute links.
