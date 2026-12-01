# Mohammed Nagdi

Static Astro site for Mohammed Nagdi's research, engineering work, and publications.

## Run the site

Use Node 24 or 26 LTS and npm.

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

Optional fields include `meta`, `links`, `figure`, and `featured`. Lower featured ranks appear first. Research shows up to three featured cards. Engineering uses the first featured entry as its lead card. Put external resources and PDFs in `links` entries with a `label` and `href` so the site can apply the new-tab behaviour. Figures live in `public/assets/` and include their dimensions, alt text, and a caption. See `attended-koopman.md` for a complete example.

## Add a publication

Copy an entry in `src/content/publications/` and edit the title, author order, venue, year, status, and resource links. The publications page lists entries newest first and the homepage lists the latest three. Keep PDF files in `public/files/` and use links like `/files/example.pdf`.

## Site conventions

- The existing CV and thesis URLs and homepage anchors are kept for incoming links.
- Internal navigation stays in the same tab. External and PDF resource links open in a new tab.
- The public URL is reserved in Astro's configuration for canonical URLs. This repository's first milestone is a local preview. GitHub Pages deployment is a later step.
- Profile and navigation icons use [Font Awesome Free 5.5.0](https://github.com/FortAwesome/Font-Awesome/tree/5.5.0) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
