# Architecture

How the SE Asset Portal (Next.js static catalog of demos/workshops mapped to the FY27 GTM framework) is structured.

## Key files
- `package.json` — Next 15, React 19, Tailwind v4, react-markdown, mermaid, highlight.js, front-matter.
- `next.config.mjs` — `output: 'export'` (fully static, `out/`), `images.unoptimized`.
- `src/app/page.tsx` — catalog landing; `src/app/modules/[slug]/page.tsx` — asset detail; `src/app/labs/[slug]/page.tsx` — lab step; `src/app/submit/page.tsx` — submit form; `src/app/not-found.tsx`; `src/app/layout.tsx`.
- `src/components/` — `CatalogClient`, `AssetCard`, `FilterSidebar`, `SearchBox`, `Badge`, `SiteHeader`, `FloatNav`, `Markdown`, `Mermaid`, `SubmitForm`.
- `src/lib/catalog.ts` — builds typed `modules`/`labs`/`assets` from `src/generated/catalog-index.json`; `getModule`, `getLab`, `allProducts`.
- `src/lib/body.ts` — server-only loader of Markdown bodies (`loadModuleBody`, `loadLabBody`); strips frontmatter and `markdown="..."` attributes; returns `''` if the file is missing.
- `src/lib/types.ts` — `ModuleAsset`, `Lab`, `AssetType`, `SolutionAreaId`, `ConversationId`, `Tier`.
- `src/lib/filters.ts`, `src/hooks/useCatalogFilters.ts` — faceted filtering.
- `src/data/taxonomy.ts` — GTM vocabulary (see `content-model.md`).

## How it works
1. `scripts/build-index.mjs` reads frontmatter only and writes `src/generated/catalog-index.json` (metadata, no bodies).
2. The catalog imports that JSON, so the landing bundle stays small. Bodies are read from disk lazily in Server Components at build time.
3. Detail pages use `generateStaticParams` and `notFound()` for unknown slugs. An "asset" currently equals a "module" (`assets = modules`).
4. Detail page shows a Draft badge when `draft`, and an external CTA when `externalUrl` is set.

## Filtering
- Facets: conversations, solutionAreas, assetTypes, levels, products plus free-text `q` (matches title, excerpt, asset type, products, lab titles/excerpts).
- AND across facets, OR within a facet (`src/lib/filters.ts`).
- State lives in URL query params: `q`, `conversation`, `solution`, `type`, `level`, `product` (comma-separated) via `useCatalogFilters`.

## Gotchas
- Never hand-edit `src/generated/catalog-index.json`; run `npm run build:index`.
- No server actions, route handlers or middleware — they would break static export.
- `src/lib/body.ts` uses `process.cwd()`; run builds from the repo root.
