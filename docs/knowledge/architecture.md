# Architecture

How the Next.js static catalog portal is structured and how data flows from Markdown to pages.

## Key files
- `package.json` — development, build, typecheck, index generation and index test scripts.
- `next.config.mjs` — static export to `out/`; `/se-labs` base path and asset prefix when `DEPLOY_TARGET=gh-pages`.
- `scripts/build-index.mjs` — reads front matter from `src/content/modules` and `src/content/labs`, writing `src/generated/catalog-index.json`.
- `src/lib/catalog.ts` — builds typed modules, labs and product values from the index.
- `src/lib/body.ts` — reads Markdown bodies and strips front matter.
- `src/lib/filters.ts`, `src/hooks/useCatalogFilters.ts` — faceted filtering and URL query state.
- `src/data/taxonomy.ts`, `src/lib/types.ts` — GTM vocabulary and catalog types.
- `src/app/` — catalog, module, lab and submit routes; `src/components/` contains their UI and Markdown renderer.

## How it works
- The catalog uses the metadata index without Markdown bodies. Detail pages use `generateStaticParams` and read bodies at build time.
- Each catalog asset is a module; labs attach through their `module` slug.
- Filters combine with AND across facets and OR within a facet. The hook updates local state and synchronizes query parameters via the History API.
- Query parameters are `q`, `conversation`, `solution`, `type`, `level` and `product` (lists are comma-separated). Text search covers asset title, excerpt, type, products and lab titles/excerpts, not Markdown bodies.
- Module pages show draft and external-link indicators when configured.

## Conventions and gotchas
- Use the `@/` alias for `src/` imports (see `tsconfig.json`).
- The site is statically exported; server runtime features are not available after deployment.
- `src/lib/body.ts` returns an empty string if a body cannot be read, and strips kramdown `markdown="..."` attributes.
- `src/components/Markdown.tsx` allows raw HTML without sanitization, and `Mermaid.tsx` uses `securityLevel: 'loose'`; review contributed content before merging.
- The comment in `public/404.html` mentions hash routing, but the app uses path routes under `src/app/`.
- The committed catalog index is generated; do not hand-edit it. `src/lib/body.ts` uses `node:fs` and belongs in server-side code.
