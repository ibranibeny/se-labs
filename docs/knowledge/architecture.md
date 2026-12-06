# Architecture

Overview of the Next.js static catalog (Major Growth SE Asset Portal) and how data flows from Markdown to pages.

## Key files

- `package.json` — scripts: `dev` (port 3001), `build`, `build:index`, `typecheck`, `test:index`. `predev`/`prebuild` run `scripts/build-index.mjs`.
- `next.config.mjs` — `output: 'export'` (static site into `out/`), unoptimized images; `basePath`/`assetPrefix` `/se-labs` only when `DEPLOY_TARGET=gh-pages`.
- `src/app/` — App Router: `page.tsx` (catalog landing), `modules/[slug]/page.tsx` (asset detail), `labs/[slug]/page.tsx` (lab step), `submit/page.tsx`, `layout.tsx`, `not-found.tsx`, `globals.css`.
- `src/components/` — `CatalogClient`, `FilterSidebar`, `SearchBox`, `AssetCard`, `Badge`, `Markdown`, `Mermaid`, `FloatNav`, `SiteHeader`, `SubmitForm`.
- `src/lib/` — `types.ts` (domain types), `catalog.ts` (typed catalog), `filters.ts` (facet logic), `body.ts` (Markdown body loader), `submit.ts` (submit flow).
- `src/hooks/useCatalogFilters.ts` — syncs filters with URL query string.
- `src/data/taxonomy.ts` — GTM vocabulary. `src/generated/catalog-index.json` — generated metadata.

## How it works

1. `scripts/build-index.mjs` parses frontmatter of `src/content/modules/*.md` and `src/content/labs/*.md` and writes `src/generated/catalog-index.json` (`{ modules, labs }`, no bodies).
2. `src/lib/catalog.ts` imports the JSON, builds `modules`/`assets` (each module gets its `labs` via `labSlugs`), and exposes `getModule`, `getLab`, `allProducts`.
3. Detail pages are server components using `generateStaticParams`; they call `loadModuleBody`/`loadLabBody` (`src/lib/body.ts`) which read the Markdown from disk, strip frontmatter and remove `markdown="..."` attributes. Missing files yield an empty string.
4. The landing page is a client component filtering with `src/lib/filters.ts`: AND across facets, OR within a facet. Facets: conversations, solutionAreas, assetTypes, levels, products, plus free-text `q` (matches title, excerpt, asset type, products, lab titles/excerpts). `countFor` ignores the dimension being counted.
5. URL params used by `useCatalogFilters`: `q`, `conversation`, `solution`, `type`, `level`, `product` (comma-separated).

## Conventions

- Path alias `@/` maps to `src/` (used in app pages).
- Every catalog card is an asset; today `assets === modules`.
- Stack: React 19, Tailwind v4, react-markdown (+ rehype-raw/slug/highlight, remark-gfm), mermaid.

## Gotchas

- Never hand-edit `src/generated/catalog-index.json`; rerun `npm run build:index` after content changes.
- No server runtime: no route handlers, server actions or middleware (static export).
- Body loading uses `process.cwd()`, so builds must run from the repo root.
