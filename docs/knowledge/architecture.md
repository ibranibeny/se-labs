# Architecture

How the Major Growth SE Asset Portal (a statically exported Next.js App Router catalog) is structured.

## Key files
- `src/app/page.tsx` – catalog landing; renders `CatalogClient` inside `Suspense`.
- `src/app/modules/[slug]/page.tsx`, `src/app/labs/[slug]/page.tsx` – detail pages, pre-rendered via `generateStaticParams()`.
- `src/app/submit/page.tsx` + `src/components/SubmitForm.tsx` – "Submit an asset" form.
- `src/lib/catalog.ts` – builds typed `modules`/`labs`/`allProducts` from `src/generated/catalog-index.json`.
- `src/lib/body.ts` – server-only loader that reads a Markdown body from `src/content/{modules,labs}/<slug>.md` and strips frontmatter.
- `src/lib/filters.ts`, `src/hooks/useCatalogFilters.ts` – faceted filtering; filter state lives in URL query params (`q`, `conversation`, `solution`, `type`, `level`, `product`).
- `src/data/taxonomy.ts`, `src/lib/types.ts` – GTM vocabulary and domain types.
- `src/components/` – `AssetCard`, `Badge`, `CatalogClient`, `FilterSidebar`, `FloatNav`, `Markdown`, `Mermaid`, `SearchBox`, `SiteHeader`, `SubmitForm`.

## How it works
- Metadata comes from the generated index (no Markdown bodies), keeping the landing bundle small; bodies load per page at build time.
- Every catalog card is an "asset" (`assets === modules`); a module may have child labs (ordered steps) or none (Demo, Case Study, draft/external).
- Markdown rendering uses react-markdown with remark-gfm, rehype-raw, rehype-slug, rehype-highlight; mermaid diagrams via `Mermaid.tsx`.
- Path alias `@/` maps to `src/` (used in app pages).

## Conventions
- Pages are Server Components; client components carry `'use client'` (e.g. `useCatalogFilters.ts`).
- No server actions, route handlers, or middleware – everything must work in a static export.

## Gotchas
- `src/generated/catalog-index.json` is generated; never hand-edit (see `build-and-deploy.md`).
- `body.ts` uses `fs` and `process.cwd()`; only call it from Server Components.
- A module's labs are matched by lab `module` == module slug.
