# Onboarding Assets

How new assets reach the catalog: direct Markdown files or the in-app Submit flow.

## Key files

- `.github/skills/onboard-asset/SKILL.md` — maintainer guide; templates in `.github/skills/onboard-asset/templates/` (`asset.md`, `draft-asset.md`, `lab.md`).
- `src/app/submit/page.tsx`, `src/components/SubmitForm.tsx` — Submit form UI.
- `src/lib/submit.ts` — validation, Markdown rendering, issue URL building.
- `README.md` — "Adding a new asset" section.

## Maintainer path

1. Create `src/content/modules/<slug>.md` (kebab-case, slug matches filename) with frontmatter (see [content-model.md](content-model.md)).
2. Optionally add labs in `src/content/labs/` with `module: <slug>` and increasing `nav_order`.
3. Run `npm run dev` (index regenerates via `predev`) or `npm run build:index`; verify with `npm run build`.

## Submit-an-asset path (no backend)

- `validateSubmission` checks fields against taxonomy ids (conversations, solution areas, asset types), slug regex `^[a-z0-9]+(?:-[a-z0-9]+)*$` and hex color `#RRGGBB`.
- `renderAssetMarkdown` builds the proposed module file; `renderIssueBody` embeds it in a four-backtick fenced block.
- `prepareIssueSubmission` builds a prefilled `https://github.com/<owner>/<repo>/issues/new` URL; if the URL exceeds `ISSUE_URL_MAX` (6000 chars) it uses a stub body instead so GitHub's length limit is not hit.
- Target repo comes from `NEXT_PUBLIC_GITHUB_OWNER` / `NEXT_PUBLIC_GITHUB_REPO`, defaulting to `ibranibeny` / `se-labs`.
- A maintainer implements accepted requests via normal PR review.

## Gotchas

- No app secrets are used; the submitter signs in to GitHub to file the issue.
- Keep submit validation in sync with `src/data/taxonomy.ts` (it derives ids from it).
