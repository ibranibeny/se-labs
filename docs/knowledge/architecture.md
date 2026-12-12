# Architecture

How the Major Growth SE Asset Portal (a statically exported Next.js catalog) is structured and how data flows from Markdown to pages.

## Key files

- `package.json` — scripts and deps (Next 15, React 19, Tailwind v4, react-markdown, mermaid, highlight.js, front-matter). `"type": "module"`.
- `next.config.mjs` — `output: 'export'`, `images.unoptimized`; `basePath`/`assetPrefix` `/se-labs` only when `DEPLOY_TARGET=gh-pages`.
- `src/app/` — App Router: `page.tsx` (catalog), `modules/[slug]/page.tsx` (asset detail), `labs/[slug]/page.tsx` (lab step), `submit/page.tsx`, `layout.tsx`, `not-found.tsx`, `globals.css`.
- `src/lib/catalog.ts` — builds typed `modules`/`labs`/`assets` from `src/generated/catalog-index.json`; `getModule`, `getLab`, `allProducts`.
- `src/lib/body.ts` — server-only loaders (`loadModuleBody`, `loadLabBody`) that read Markdown from `src/content/` and strip frontmatter; returns `''` on error.
- `src/lib/types.ts` — `ModuleAsset`, `Lab`, `AssetType`, `SolutionAreaId`, `ConversationId`, `Tier`.
- `src/lib/filters.ts` — pure faceted filtering (`filterAssets`, `countFor`, `activeFilterCount`).
- `src/hooks/useCatalogFilters.ts` — client hook; filter state lives in the URL query string.
- `src/data/taxonomy.ts` — FY27 GTM vocabulary (see `content-model.md`).
- `src/components/` — `CatalogClient`, `FilterSidebar`, `SearchBox`, `AssetCard`, `Badge`, `SiteHeader`, `FloatNav`, `Markdown`, `Mermaid`, `SubmitForm`.

## How it works

1. `scripts/build-index.mjs` parses frontmatter of `src/content/modules/*.md` and `src/content/labs/*.md` into `src/generated/catalog-index.json` (`{ modules, labs }`, no bodies). It runs via the `predev` and `prebuild` npm hooks (or `npm run build:index`).
2. The catalog landing imports only the index (small bundle). Detail pages (`generateStaticParams` over index slugs) read the Markdown body on the server at build time and render it with `Markdown`/`Mermaid` components.
3. Labs link to modules via lab `module: <slug>`; labs are sorted by `nav_order` and drive prev/next navigation in `labs/[slug]/page.tsx`.
4. Filtering: AND across facets (conversations, solution areas, asset types, levels, products), OR within a facet. URL params: `q`, `conversation`, `solution`, `type`, `level`, `product` (comma-separated). Free-text search covers title, excerpt, asset type, products, lab titles and excerpts.

## Conventions

- Path alias `@/` maps to `src/` (used in app pages).
- No server actions, route handlers or middleware — everything must be pre-renderable for static export.
- Client components start with `'use client'`.

## Gotchas

- `src/generated/catalog-index.json` is tracked in git but auto-generated; never hand-edit. Regenerate with `npm run build:index`.
- A module's `levels` are derived from its labs' `level` values; if it has no labs they are derived from `level_range` (e.g. `L100–L400`, parsed to 100–500 steps).
- `loadBody` also strips kramdown `markdown="..."` attributes.
- `next.config.mjs` sets `turbopack.root` to avoid a stray-lockfile workspace-root misdetection.
- Dev server runs on port 3001 (`next dev -p 3001`), although the onboarding skill/README mention 3000.
