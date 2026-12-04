# Architecture

How the Major Growth SE Asset Portal (a static Next.js catalog of workshops, demos, reference architectures and case studies) is structured.

## Key files

- `package.json` — Next 15 (App Router), React 19, Tailwind 4, `react-markdown`, `mermaid`, `front-matter`. ES modules.
- `next.config.mjs` — `output: 'export'` (fully static, `out/`), unoptimized images; `basePath`/`assetPrefix` `/se-labs` only when `DEPLOY_TARGET=gh-pages`.
- `src/app/page.tsx` — catalog landing page; `src/app/modules/[slug]/page.tsx` and `src/app/labs/[slug]/page.tsx` — detail pages using `generateStaticParams`; `src/app/submit/page.tsx` — submit form; `src/app/not-found.tsx`, `layout.tsx`, `globals.css`.
- `src/lib/catalog.ts` — builds typed `modules`/`labs` from `src/generated/catalog-index.json`.
- `src/lib/body.ts` — server-only loader that reads a Markdown file from `src/content/{modules,labs}` and strips frontmatter (and `markdown="..."` attributes).
- `src/lib/types.ts` — `ModuleAsset`, `Lab`, `AssetType`, `SolutionAreaId`, `ConversationId`, `Tier`.
- `src/lib/filters.ts`, `src/hooks/useCatalogFilters.ts` — faceted filtering (`q`, conversations, solution areas, asset types, levels, products) and facet counts.
- `src/data/taxonomy.ts` — FY27 GTM vocabulary (see `content-model.md`).
- `src/components/` — `CatalogClient`, `FilterSidebar`, `SearchBox`, `AssetCard`, `Badge`, `Markdown` (react-markdown + gfm, raw HTML, slug, highlight), `Mermaid`, `FloatNav`, `SiteHeader`, `SubmitForm`.

## How it works

1. Markdown files under `src/content/` hold all metadata (YAML frontmatter) and bodies.
2. `scripts/build-index.mjs` turns frontmatter into `src/generated/catalog-index.json` (no bodies) so the landing bundle stays small.
3. Client components filter the in-memory catalog; detail pages are pre-rendered at build time and load bodies from disk via `src/lib/body.ts`.

## Conventions

- Dev server uses port 3001 (`npm run dev`); `predev`/`prebuild` regenerate the index.
- No server actions, route handlers or middleware — keep everything static-export compatible.

## Gotchas

- `src/generated/catalog-index.json` is committed but auto-generated; never hand-edit. Run `npm run build:index` after content changes.
- Server-only code (`body.ts`, uses `node:fs`) must not be imported in client components.
- `next.config.mjs` sets `turbopack.root` to avoid workspace-root mis-inference.
