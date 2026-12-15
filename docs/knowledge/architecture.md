# Architecture

How the Next.js static catalog portal is structured and how data flows from Markdown to pages.

## Key files
- `package.json` — scripts: `dev` (port 3001), `build`, `typecheck`, `build:index`, `test:index`; `predev`/`prebuild` run the index builder.
- `next.config.mjs` — `output: 'export'` (static site into `out/`); `basePath`/`assetPrefix` `/se-labs` only when `DEPLOY_TARGET=gh-pages`.
- `scripts/build-index.mjs` — reads front matter from `src/content/modules` and `src/content/labs`, writes `src/generated/catalog-index.json`.
- `src/lib/catalog.ts` — builds typed `modules`/`labs`/`allProducts` from the generated index; `getModule`, `getLab`.
- `src/lib/types.ts` — `ModuleAsset`, `Lab`, `AssetType`, `ConversationId`, `SolutionAreaId`.
- `src/lib/body.ts` — server-only loader that strips front matter and reads Markdown bodies lazily.
- `src/lib/filters.ts`, `src/hooks/useCatalogFilters.ts` — faceted filtering; filter state lives in URL query params (`q`, `conversation`, `solution`, `type`, `level`, `product`).
- `src/data/taxonomy.ts` — GTM vocabulary (conversations, tiers, solution areas, asset types, `LEVELS`).
- `src/app/` — routes: `page.tsx` (catalog), `modules/[slug]`, `labs/[slug]`, `submit`, `not-found.tsx`.
- `src/components/` — `CatalogClient`, `FilterSidebar`, `AssetCard`, `Markdown` (react-markdown + gfm, raw HTML, slug, highlight.js), `Mermaid`, `SubmitForm`, etc.

## How it works
- The landing page uses only the metadata index (no bodies), keeping the bundle small.
- Detail pages (`modules/[slug]`, `labs/[slug]`) use `generateStaticParams` and read bodies at build time via `src/lib/body.ts`.
- Every catalog card is an "asset" (`assets === modules`); labs attach to a module via their `module` slug.
- Module pages show a Draft pill, an external-link CTA when `externalUrl` is set, and a source site/repo section when `sourceSite`/`sourceRepo` exist.
- Tailwind CSS v4 (`postcss.config.mjs`, `src/app/globals.css`).

## Conventions
- Use the `@/` alias for `src/` imports (see `tsconfig.json`).
- No server runtime features (server actions, route handlers, middleware) — they break static export.

## Gotchas
- `src/generated/catalog-index.json` is committed but auto-generated; never hand-edit.
- `src/lib/body.ts` uses `node:fs`; call it only from Server Components.
