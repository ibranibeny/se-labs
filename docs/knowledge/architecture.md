# Architecture

Overview of the Next.js static catalog app: routes, data flow, and where code lives.

## Key files

- `package.json` — scripts and deps (Next 15, React 19, Tailwind v4, react-markdown, Mermaid, highlight.js, front-matter).
- `next.config.mjs` — `output: 'export'`, unoptimized images, `basePath` only when `DEPLOY_TARGET=gh-pages`.
- `tsconfig.json` — path alias `@/*` → `./src/*`.
- `src/app/` — App Router: `page.tsx` (catalog), `modules/[slug]/page.tsx` (asset detail), `labs/[slug]/page.tsx` (lab step), `submit/page.tsx`, `layout.tsx`, `not-found.tsx`, `globals.css`.
- `src/lib/catalog.ts` — builds typed `modules`/`labs` from `src/generated/catalog-index.json`; `getModule`, `getLab`, `allProducts`.
- `src/lib/body.ts` — server-only loader that reads a Markdown body from `src/content/{modules,labs}/<slug>.md` and strips frontmatter.
- `src/lib/types.ts` — domain types (`ModuleAsset`, `Lab`, `ConversationId`, `SolutionAreaId`, `AssetType`, `Tier`).
- `src/lib/filters.ts` — faceted filtering and facet counts.
- `src/hooks/useCatalogFilters.ts` — URL query-string ↔ filter state.
- `src/data/taxonomy.ts` — GTM vocabulary (conversations, solution areas, asset types, `LEVELS`).
- `src/components/` — `CatalogClient`, `FilterSidebar`, `AssetCard`, `SearchBox`, `Badge`, `SiteHeader`, `FloatNav`, `Markdown`, `Mermaid`, `SubmitForm`.

## How it works

1. `scripts/build-index.mjs` (npm `predev`/`prebuild`) parses frontmatter into `src/generated/catalog-index.json` (metadata only, no bodies).
2. `catalog.ts` joins labs to modules via each lab's `module` slug (`labSlugs`).
3. Detail pages are Server Components with `generateStaticParams`; they call `loadModuleBody`/`loadLabBody` at build time and render with the client `Markdown` component.
4. The landing page (client `CatalogClient`) filters the in-memory index. Filter facets: conversation, solution area, asset type, level, product, plus free-text `q`.
5. URL params: `q`, `conversation`, `solution`, `type`, `level`, `product` (comma-separated) — see `src/hooks/useCatalogFilters.ts`.
6. Filter semantics: AND across facets, OR within a facet (`src/lib/filters.ts`). `countFor` ignores the facet being counted so sibling counts stay meaningful. Text search covers title, excerpt, asset type, products, and lab titles/excerpts.

## Conventions

- Client components start with `'use client'`; anything using `node:fs` (`body.ts`) must stay in Server Components.
- Import via `@/…` alias in app code.
- No server actions, route handlers, or middleware — everything must be statically exportable.

## Gotchas

- `src/generated/catalog-index.json` is generated and committed; never hand-edit. Run `npm run build:index` after content changes.
- `body.ts` removes kramdown `markdown="..."` attributes and returns `''` if a file is missing.
- A module's `levels` come from its labs' numeric `level`s; if it has none, they're derived from `level_range` (`L100–L400` → 100..400).
- Dev server port is 3001 (`next dev -p 3001`), although the README mentions 3000.
