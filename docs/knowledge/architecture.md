# Architecture

How the Major Growth SE Asset Portal (a statically exported Next.js catalog) is structured and how data flows from Markdown to pages.

## Key files

- `package.json` — scripts and deps (Next 15, React 19, Tailwind v4, react-markdown, mermaid, front-matter).
- `next.config.mjs` — `output: 'export'`, `images.unoptimized`, GitHub Pages `basePath`/`assetPrefix` when `DEPLOY_TARGET=gh-pages`.
- `scripts/build-index.mjs` — builds `src/generated/catalog-index.json` from content frontmatter.
- `src/lib/catalog.ts` — turns the generated index into typed `modules`/`labs`/`assets`; helpers `getModule`, `getLab`, `allProducts`.
- `src/lib/body.ts` — `loadModuleBody` / `loadLabBody` read a Markdown body from `src/content/` (server only), strip frontmatter and kramdown `markdown="..."` attributes.
- `src/lib/types.ts`, `src/data/taxonomy.ts` — domain types and the GTM vocabulary.
- `src/app/page.tsx` (catalog), `src/app/modules/[slug]/page.tsx`, `src/app/labs/[slug]/page.tsx`, `src/app/submit/page.tsx`, `src/app/not-found.tsx`, `src/app/layout.tsx`.
- `src/components/` — `CatalogClient`, `FilterSidebar`, `SearchBox`, `AssetCard`, `Badge`, `Markdown`, `Mermaid`, `FloatNav`, `SiteHeader`, `SubmitForm`.
- `src/hooks/useCatalogFilters.ts`, `src/lib/filters.ts` — filtering (see `catalog-filtering.md`).

## How it works

1. `npm run dev` / `npm run build` run `predev` / `prebuild` → `node scripts/build-index.mjs`, which parses frontmatter of `src/content/modules/*.md` and `src/content/labs/*.md` and writes the metadata-only index (no bodies).
2. The landing page and client code import only the index (via `src/lib/catalog.ts`), keeping the bundle small.
3. Module and lab detail pages are statically generated (`generateStaticParams` over `modules` / `labs`); bodies are read from disk at build time with `src/lib/body.ts` and rendered by `src/components/Markdown.tsx` (react-markdown, remark-gfm, rehype-raw/slug/highlight; Mermaid via `Mermaid.tsx`).
4. Labs link to an asset via `module: <slug>` frontmatter; `build-index.mjs` collects them into the module's `labSlugs`, ordered by `nav_order`. Lab pages derive prev/next from the sibling labs of the module.
5. Path alias `@/` maps to `src/` (used in pages, e.g. `@/lib/catalog`).

## Conventions

- Every catalog card is a module (`assets === modules` in `catalog.ts`).
- Server-only code (`node:fs`) stays in `src/lib/body.ts`, used only by Server Components.
- Client components are marked `'use client'` (e.g. `useCatalogFilters`).

## Gotchas

- Never hand-edit `src/generated/catalog-index.json`; it is committed but regenerated on every dev/build.
- No server actions, route handlers or middleware: the site must remain fully static-exportable.
- `public/404.html` still describes a legacy hash-routing redirect to `/se-labs/`; the app itself uses path routing.
