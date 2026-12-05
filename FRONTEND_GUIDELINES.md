# Frontend guidelines

Keep the established researcher portfolio design consistent as content and pages grow. These are site-specific decisions, informed by the references below; the exact font sizes are design choices, not WCAG requirements.

## References and design direction

- [Fred Hohman’s homepage](https://fredhohman.com/) informs image-led research cards, restrained accents, and compact resource actions.
- [Fred Hohman’s paper pages](https://fredhohman.com/papers/embedding-atlas) inform publication titles, authors, resources, summaries, figures, and BibTeX.
- [web.dev typography](https://web.dev/learn/design/typography) explains relative units, bounded responsive sizes, readable line lengths, and line height.
- [WAI heading structure](https://www.w3.org/WAI/tutorials/page-structure/headings/) informs semantic headings independently of visual size.
- [WCAG text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html), [target sizes](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html), [resize text](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html), [reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html), and [text spacing](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html) define the accessibility checks.

Preserve the centred glass header, three research cards and two engineering cards on desktop, current imagery, heading-led homepage sections, restrained blue/teal palette, and compact footer. Do not introduce a new font or dependency for routine presentation work.

## Typography

Use `system-ui, sans-serif`, browser-default root sizing, and the shared tokens in `src/styles/site.css`. Pixel equivalents below assume a 16px browser default. Do not set a fixed root font size.

| Role | Token | Size | Line height |
| --- | --- | --- | --- |
| Page titles and homepage name | `--text-page-title` | 1.875–2.5rem / 30–40px | 1.2 |
| Main section headings | `--text-section` | 1.625–2rem / 26–32px | 1.2 |
| Project card titles | `--text-card-title` | 1.375rem / 22px | 1.3 |
| Project list and publication titles; header name | `--text-list-title` | 1.125rem / 18px | 1.3 |
| Detail-page section headings | `--text-detail-heading` | 1.5rem / 24px | 1.2 |
| About and More work headings | `--text-subheading` | 1.25rem / 20px | 1.3 |
| Body, introduction, and descriptions | `--text-body` | 1rem / 16px | 1.6 |
| Dates, labels, captions, footer, and citations | `--text-small` | .875rem / 14px | 1.5, or 1.6 for citation blocks |

Use weight 400 for body and secondary text, 500 for controls, and 600 for headings and strong labels. Navigation is 16px on desktop and 14px below 768px. Social/navigation icons are 14px; resource icons are 12px. The animated theme symbol retains its established size.

Give repeated elements visual classes such as `project-card-title`, `project-list-title`, `project-summary`, and `component-heading`. Never change a component’s appearance just because it uses h2 on a section page and h3/h4 on the homepage. Linked titles inherit the heading’s typography. Heading ranks still follow the document hierarchy, with one h1 per page.

## Layout and spacing

Headings and proximity provide homepage section separation, informed by [NN/g’s visual hierarchy guidance](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/) and [GOV.UK’s optional visible section breaks](https://design-system.service.gov.uk/styles/section-break/).

Use shared spacing tokens, not near-duplicate decimal values.

| Token | Size |
| --- | --- |
| `--space-1` | .25rem / 4px |
| `--space-2` | .5rem / 8px |
| `--space-3` | .75rem / 12px |
| `--space-4` | 1rem / 16px |
| `--space-5` | 1.5rem / 24px |
| `--space-6` | 2rem / 32px |
| `--space-7` | 3rem / 48px |

Use 8px between project titles and descriptions and between descriptions and years. Resource rows use 12px separation; cards reserve at least 16px above their bottom action row. Detail sections use 32px above headings and 12px below; normal prose blocks use 16px spacing. Homepage sections have no decorative divider. Each section owns a single gap above its heading: 48px on desktop/tablet and 32px below 768px, measured from the preceding content container. Do not add bottom padding between sections. The introduction retains a combined 48px gap to Featured research (32px introduction padding plus 16px section padding). Section headings sit 24px above their content, reduced to 16px below 768px. Preserve the final About section’s bottom padding (48px, or 32px at 630px and below) and the borders within lists and About subsections. Footer padding remains 24px. Its three groups are spaced across the reading width: copyright left, small icons in the middle, and Back to top right. At 480px and below, copyright and Back to top occupy the first row, with centred icons below.

Keep existing width roles: main canvas 67.5rem, ordinary reading content 40rem, paper blocks 46rem, and detail figures 50rem. All widths shrink to the viewport. Keep text left aligned, balance short headings, and let descriptions wrap naturally. Do not enforce an exact line count or truncate approved copy to fit a card.

Below 768px, cards stack and the inner header uses two rows. About stacks below 631px. Very small screens may wrap contact and navigation controls further to preserve usability. User font and text-spacing preferences must not clip content.

## Component and content rules

- Project order is **title → description → year → resource actions** on both homepage and section listings. Omit missing years without an empty date row. Keep the approved chronological years.
- Resource actions use consistent small pills and the order Project, Demo, Paper/PDF, Code, then other available resources. Do not invent destinations. Internal project navigation stays in the same tab; external resources and PDFs open in a new tab with `noopener noreferrer` and an accessible announcement.
- Button-style links remain underline-free in all states. Ordinary inline text links retain their underlines. Preserve visible keyboard focus, the blue/teal hover and focus highlights, and one-tap touch navigation.
- Paper pages retain title, venue/year, authors, resource links, research summary, figure, Research question, Approach, Evaluation, and BibTeX where supplied. Other projects retain their existing meaningful section headings. Do not force every project into a paper template or add unsupported facts.
- Education uses **Class of [graduation year]**. Research interests retain the approved order. Company project descriptions stay at the agreed public level. Never infer private architecture, performance figures, leadership, or employment details from generic product capabilities.
- Publications stays hidden from the homepage and main navigation through `showPublications` in `src/config/site.ts`. When restored, show the full newest-first list, not a three-entry cap.

## Colour, imagery, and motion

Use the existing semantic colour tokens: `--ink` for headings, `--body` for prose, `--muted` for secondary information, `--link`/blue for navigation and research, and teal for engineering and About accents. Use `--page`, `--surface`, and `--control` for their established backgrounds. Do not add unrelated colours to solve local styling issues.

`figure` supplies the listing image. Optional `detailFigure` supplies a different project-page visual; otherwise reuse `figure`. Provide dimensions and meaningful alt text. Captions are optional and should only appear when deliberately supplied; research-card captions remain hidden. Keep scientific plots on readable backgrounds, the genome map on its dark background, and engineering illustrations fully contained rather than cropped.

Default themes follow the system, with remembered manual light/dark choices applied before paint. Preserve the 420ms crossfade, animated theme control, reduced-motion behaviour, and solid background fallback for reduced transparency or missing backdrop-filter support.

## Validation before delivery

1. Run `npm run check`, `npm run build`, and `git diff --check`.
2. Check all built routes, including retained Publications and 404. Compare the same cards, list items, and About blocks on the homepage and their section pages. Their computed type sizes, weights, line heights, and information order must match.
3. Review at 320, 390, 768, and 1280 CSS pixels in both themes. Test 200% text enlargement and user overrides of line-height 1.5, paragraph spacing 2em, letter-spacing .12em, and word-spacing .16em without content loss. These overrides are a resilience test, not required default styling.
4. Check keyboard focus and activation, resource URLs and new-tab behaviour, CV availability, About anchors, theme persistence, reduced motion, and Back to top. Small standalone targets must be at least 24×24 CSS pixels or satisfy the WCAG spacing exception; retain 44px main navigation/theme controls and at least 28px compact icon targets.
5. Measure normal-text contrast at 4.5:1 or higher and large-text contrast at 3:1 or higher, including hover/focus surfaces. Check representative screenshots for awkward wrapping and clipped figures. Passing a build alone does not establish accessibility conformance.
