# Onboarding Assets

How maintainers add assets and how the in-app Submit flow hands requests to GitHub.

## Key files
- `.github/skills/onboard-asset/SKILL.md` and its `templates/` — guide and front-matter templates.
- `src/app/submit/page.tsx`, `src/components/SubmitForm.tsx` — Submit an asset form.
- `src/lib/submit.ts` — submission validation, Markdown rendering and issue handoff.
- `scripts/build-index.test.mjs` — catalog index regression tests.

## How it works
1. The form validates the title, slug, excerpt, taxonomy selections and optional color, order and HTTPS external URL.
2. It prepares a GitHub new-issue URL labelled `asset-submission`, titled `Onboard asset: <title>`, using `NEXT_PUBLIC_GITHUB_OWNER` and `NEXT_PUBLIC_GITHUB_REPO` (defaulting to `ibranibeny` and `se-labs`). No backend or app secrets are required.
3. If the full URL exceeds 6000 characters, the form copies the full issue body to the clipboard and offers a continuation link only after copying succeeds. The submitter pastes the body and submits the issue.
4. The issue contains the proposed `src/content/modules/<slug>.md`; a maintainer reviews it and implements an accepted request through a PR. A completed issue closure can trigger the knowledge-base workflow.

## Conventions and gotchas
- Use a unique filename matching the slug. Add optional labs with `module: <slug>` and select taxonomy values from `src/data/taxonomy.ts`.
- The form shows External URL only when Draft is checked and has no `icon`, `source_site` or `source_repo` fields; maintainers can set these (or a non-draft `external_url`) in the file.
- `renderAssetMarkdown` writes product tags unquoted in a YAML list; check tags containing YAML punctuation.
- `README.md` suggests GitHub Variables for `NEXT_PUBLIC_GITHUB_*`, but `.github/workflows/deploy-gh-pages.yml` does not pass them to the build.
- Regenerate the index with `npm run build:index` and verify changes with `npm run test:index`, `npm run typecheck` and `npm run build`. Update relevant asset-specific tests when needed.
