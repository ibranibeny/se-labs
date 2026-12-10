# Architecture

How the SE Asset Portal (Next.js static site) is structured and how data flows from Markdown to pages.

## Key files
- `package.json` — scripts; `next.config.mjs` — static export + GitHub Pages config; `tsconfig.json` — strict TS, `@/*` → `src/*`.
- `src/app/page.tsx` (catalog), `src/app/modules/[slug]/page.tsx` (asset detail), `src/app/labs/[slug]/page.tsx` (lab step), `src/app/submit/page.tsx`, `src/app/layout.tsx`, `src/app/not-found.tsx`.
- `src/lib/catalog.ts` — builds typed `modules`/`labs`/`assets`/`allProducts` from `src/generated/catalog-index.json`.
- `src/lib/body.ts` — server-only loader that reads a Markdown body from `src/content/{modules,labs}` and strips frontmatter (`loadModuleBody`, `loadLabBody`).
- `src/lib/types.ts` — `ModuleAsset`, `Lab`, `ConversationId`, `SolutionAreaId`, `AssetType`, `Tier`.
- `src/lib/filters.ts`, `src/hooks/useCatalogFilters.ts` — faceted filtering and URL state.
- `src/data/taxonomy.ts` — GTM vocabulary (conversations, tiers, solution areas, asset types).
- `src/components/` — `CatalogClient`, `FilterSidebar`, `SearchBox`, `AssetCard`, `Badge`, `Markdown`, `Mermaid`, `FloatNav`, `SiteHeader`, `SubmitForm`.

## How it works
- Stack: Next.js 15 App Router, React 19, TypeScript, Tailwind v4, react-markdown (+gfm, raw, slug, highlight) and Mermaid.
- Metadata comes from a generated index (see `content-model.md`); the landing page only loads that index. Bodies are read at build time in Server Components, and detail pages use `generateStaticParams` over `modules`/`labs`.
- Every catalog card is an asset (`assets === modules`). A module may have child labs (ordered by `nav_order`) or none (demo/case study).
- Filtering (`src/lib/filters.ts`): AND across facets, OR within a facet. Facets: conversations, solutionAreas, assetTypes, levels, products. Free-text `q` matches title, excerpt, asset type, products and lab titles/excerpts.
- Filter state lives in the URL query: `q`, `conversation`, `solution`, `type`, `level`, `product` (comma-separated) via `useCatalogFilters`, so views are shareable.

## Conventions
- Use the `@/` alias for imports in `src/app`.
- Valid taxonomy ids come only from `src/data/taxonomy.ts`; add types in `src/lib/types.ts` if the vocabulary changes.
- `noUnusedLocals` is on; run `npm run typecheck`.

## Gotchas
- No server runtime: the app is `output: 'export'`, so no route handlers, middleware or server actions.
- `src/lib/body.ts` swallows read errors and returns an empty string.
