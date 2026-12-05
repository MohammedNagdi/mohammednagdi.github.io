# Mohammed Nagdi

Static Astro site for Mohammed Nagdi's research, engineering work, and publications.

Follow [the frontend guidelines](FRONTEND_GUIDELINES.md) when adding or changing presentation.

## Run the site

Use Node 24 and npm (`nvm use` if you use nvm).

```sh
npm ci
npm run dev
```

Open the local URL printed by Astro. Run `npm run check` for type and content checks, `npm run build` to generate `dist/`, and `npm run preview` to serve the production build.

## Add a standalone page

1. Copy `src/pages/about.astro` to `src/pages/example.astro`.
2. Keep `SiteLayout`, remove the About-specific content, and set the new page's title, description, and body. The page is available at `/example/`.
3. Add a link in `src/components/Navigation.astro` if the page belongs in the main navigation.

## Add a project

Create a Markdown file in `src/content/research/` or `src/content/engineering/`. The filename sets the URL. A Markdown body creates a detail page. A file with only frontmatter appears as a short listing.

```md
---
title: Example research project
summary: A short description of the work.
year: 2026
---

## Approach

Describe the work and link to the supporting evidence.
```

Optional fields include `links`, `figure`, `detailFigure`, and `featured`. Use `figure` for the listing illustration and an optional `detailFigure` for a separate diagram on the project page; otherwise the project page reuses `figure`. Lower featured ranks appear first. Research shows up to three featured cards. Engineering shows up to two featured entries with figures as cards. Put external resources and PDFs in `links` entries with a `label` and `href` so the site can apply the new-tab behaviour. Figures live in `public/assets/` and include their dimensions, alt text, and an optional caption. See `attended-koopman.md` for a complete example.

## Add a publication

Copy an entry in `src/content/publications/` and edit the title, author order, venue, year, status, and resource links. The publications page lists all entries newest first. Keep PDF files in `public/files/` and use links like `/files/example.pdf`.

For a paper project, use the same filename in the research and publications collections. Its existing research detail page then shows the publication title, venue, authors, optional `abstract` research summary, and optional `bibtex` citation, alongside the project figure and Markdown sections. Keep Research question, Approach, and Evaluation in the research Markdown body. Paper resource links point directly to arXiv or the publisher, while Project links open the local detail page.

## Restore the Publications section

Publications are temporarily hidden from the homepage and main navigation because the current papers are already featured under Research. The publication content and direct `/publications/` page remain available, and paper metadata continues to appear on research detail pages.

When additional publications are added, set `showPublications` to `true` in `src/config/site.ts`. This restores the navigation link and a full, newest-first homepage list with no three-item limit. Keep the longer list as the bibliography grows.

## Site conventions

- The existing CV and thesis URLs and homepage anchors are kept for incoming links.
- Internal navigation stays in the same tab. External and PDF resource links open in a new tab.
- The public website is https://mohammednagdi.github.io/. Astro uses this root address for canonical URLs; do not add a repository-name base path.
- Profile and navigation icons use [Font Awesome Free 5.5.0](https://github.com/FortAwesome/Font-Awesome/tree/5.5.0) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

Layout and card patterns are adapted from Fred Hohman’s website. See [third-party notices](THIRD_PARTY_NOTICES.md) for the MIT licence.

## Publish changes

The active repository is [MohammedNagdi/mohammednagdi.github.io](https://github.com/MohammedNagdi/mohammednagdi.github.io). GitHub Pages must use **GitHub Actions** as its publishing source.

Commit and push approved changes to `main`. The workflow installs locked dependencies with Node 24, runs Astro checks, builds the site, and deploys only after a successful build. Pull requests run checks without publishing. You can retry a deployment from **Actions → Check and deploy website → Run workflow**.

During migration this project is prepared as `mohammednagdi-website`; its deployment job stays disabled until the repository is named `mohammednagdi.github.io`. After the rename, configure Pages and run the workflow manually. Subsequent pushes deploy automatically.

## Previous website and recovery

The previous Hugo/Toha site is retained in the private `MohammedNagdi/personal-website-legacy` repository for historical reference. Its code history is separate from this Astro project. Keep its Pages publishing and Actions disabled.

A verified pre-migration backup contains all old branches and tags, published `gh-pages` files, and exported GitHub records. Its location and launch verification are recorded in `MIGRATION.md`. Exported records do not recreate GitHub metadata removed by fork detachment.

If a launch deployment fails, first repair or rerun the workflow. For emergency recovery, restore the backed-up published files as a Pages artifact in this active repository; do not overwrite or merge the two source histories. Keep the legacy backup intact.
