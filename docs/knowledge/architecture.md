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
- Filters combine with AND across facets and OR within a facet. The hook updates local state and synchronizes query parameters (`q`, `conversation`, `solution`, `type`, `level`, `product`) via the History API.
- Text search covers title, excerpt, asset type, products, and lab titles and excerpts, not Markdown bodies.
- `src/components/Markdown.tsx` renders GFM, raw HTML, syntax highlighting and Mermaid fences (`src/components/Mermaid.tsx`).
- Module pages show draft and external-link indicators when configured.

## Conventions and gotchas
- Use the `@/` alias for `src/` imports (see `tsconfig.json`).
- A new metadata field must be mapped in `scripts/build-index.mjs`, `src/lib/catalog.ts` and `src/lib/types.ts`.
- Raw HTML is not sanitized and Mermaid uses `securityLevel: 'loose'`, so review submitted Markdown as trusted-code input.
- The site is statically exported; server runtime features are not available after deployment.
- The committed catalog index is generated; do not hand-edit it. `src/lib/body.ts` uses `node:fs` and belongs in server-side code.
