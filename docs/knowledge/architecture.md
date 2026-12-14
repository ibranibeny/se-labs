# Architecture

Overview of the Major Growth SE Asset Portal: a statically exported Next.js catalog of SE assets (demos, workshops, reference architectures, case studies).

## Key files

- `package.json` — scripts and dependencies (Next 15, React 19, Tailwind v4, react-markdown, mermaid, highlight.js, front-matter).
- `next.config.mjs` — `output: 'export'`, unoptimized images, GitHub Pages base path (see `build-and-deploy.md`).
- `tsconfig.json` — path alias `@/*` → `src/*`.
- `src/app/` — App Router: `page.tsx` (catalog), `modules/[slug]/page.tsx` (asset detail), `labs/[slug]/page.tsx` (lab step), `submit/page.tsx`, `not-found.tsx`, `layout.tsx`, `globals.css`.
- `src/components/` — `CatalogClient`, `FilterSidebar`, `SearchBox`, `AssetCard`, `Badge`, `Markdown`, `Mermaid`, `FloatNav`, `SiteHeader`, `SubmitForm`.
- `src/lib/` — `catalog.ts` (typed catalog), `types.ts`, `filters.ts`, `body.ts`, `submit.ts`.
- `src/hooks/useCatalogFilters.ts` — URL-backed filter state.
- `src/data/taxonomy.ts` — GTM vocabulary.
- `src/generated/catalog-index.json` — generated metadata index.

## How it works

1. Content is Markdown + YAML frontmatter in `src/content/` (see `content-model.md`).
2. `scripts/build-index.mjs` writes `src/generated/catalog-index.json` (metadata only, no bodies).
3. `src/lib/catalog.ts` imports that JSON and builds `modules`/`assets`/`labs`, joining each module to its labs via `labSlugs`. Every catalog card is currently a "module" (`assets === modules`).
4. Detail pages (`modules/[slug]`, `labs/[slug]`) are Server Components using `generateStaticParams`; they load the Markdown body at build time with `src/lib/body.ts` (strips frontmatter, removes kramdown `markdown="..."` attributes) and render it via `src/components/Markdown.tsx`.
5. The landing page renders `CatalogClient` (inside `Suspense`) which filters client-side with `src/lib/filters.ts`.
6. Filters live in the URL query string (`q`, `conversation`, `solution`, `type`, `level`, `product`, comma-separated) via `useCatalogFilters`, so views are shareable.

## Filtering rules (`src/lib/filters.ts`)

- AND across facet dimensions, OR within one dimension.
- Free-text search covers title, excerpt, asset type, products, and lab titles/excerpts.
- `countFor` computes facet counts ignoring the dimension being counted.

## Conventions

- Metadata comes from the generated index; bodies are loaded lazily on the server — keep the landing bundle free of Markdown bodies.
- Use the `@/` alias for imports from `src/`.

## Gotchas

- No server runtime: no route handlers, server actions, or middleware (static export).
- Never hand-edit `src/generated/catalog-index.json`.
- Lab pages inherit taxonomy from their parent module; labs carry no taxonomy of their own.
