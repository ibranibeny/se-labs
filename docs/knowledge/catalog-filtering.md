# Catalog Filtering and Submit Flow

How the faceted catalog filters work (URL-backed) and how the "Submit an asset" page builds a GitHub issue without a backend.

## Key files

- `src/lib/filters.ts` — `FilterState`, `matchesAsset`, `filterAssets`, `countFor`, `activeFilterCount`.
- `src/hooks/useCatalogFilters.ts` — reads/writes filters in the URL query string via `next/navigation`.
- `src/components/CatalogClient.tsx`, `FilterSidebar.tsx`, `SearchBox.tsx`, `AssetCard.tsx`.
- `src/lib/submit.ts`, `src/components/SubmitForm.tsx`, `src/app/submit/page.tsx`.
- `.env.example` — `NEXT_PUBLIC_GITHUB_OWNER`, `NEXT_PUBLIC_GITHUB_REPO` (default `ibranibeny`/`se-labs`).

## Filtering

- Facets: conversations, solutionAreas, assetTypes, levels, products, plus free-text `q` (matches title, excerpt, asset type, products, lab titles/excerpts).
- Semantics: AND across facets, OR within a facet.
- `countFor` counts a facet value while ignoring that facet's own selection, so sibling options stay meaningful.
- URL params: `q`, `conversation`, `solution`, `type`, `level`, `product` (comma-separated values), so filtered views are shareable.

## Submit flow

- `validateSubmission` checks title, slug (kebab-case regex, derived from title if empty), excerpt, asset type, ≥1 conversation and solution area (against `taxonomy.ts`), hex color, numeric order, and `external_url` (must be `https:`).
- `renderAssetMarkdown` produces the module file; `renderIssueBody` wraps it with submitter info and a review checklist.
- `prepareIssueSubmission` embeds everything in a prefilled `issues/new` URL (label `asset-submission`, title `Onboard asset: <title>`) if the URL is ≤ 6000 chars; otherwise it uses a short stub and returns the full body for the clipboard.
- An issue never changes the catalog; a maintainer implements it via a PR to `main`.

## Gotchas

- Adding a facet requires updating `FilterState`, `predicates`, `countFor`'s switch, and the URL mapping in `useCatalogFilters.ts`.
- The Submit form validates taxonomy values; keep `taxonomy.ts` as the single source of valid ids.
