# Website migration

- Date: 2026-12-05
- Live address: https://mohammednagdi.github.io/
- New source: the existing Astro project, on main, with separate history.
- Legacy destination: MohammedNagdi/personal-website-legacy (private archive after fork detachment).
- Local backup: /Users/mohammedahmed/Documents/ChatGPT/Website/backups/website-migration-2026-12-05/
- Backup includes a remote mirror, verified branch/tag bundle, gh-pages archive, repository/Pages/workflow settings, and pull-request records and diffs.
- Legacy public homepage links checked: #home, #projects, #about, #experiences, #education, #Skills and /files/Mohammed_Nagdi_CV.pdf. All remain present. Both thesis download paths also remain available.
- Obsolete Hugo sample content is not republished; unmatched paths use the custom 404 page.
- GitHub profile README is unchanged; its website link already uses the retained address.
- Preparation build: passed, run 47536170323 (https://github.com/MohammedNagdi/mohammednagdi.github.io/actions/runs/47536170323).
- First production deployment: passed, run 47536391944 (https://github.com/MohammedNagdi/mohammednagdi.github.io/actions/runs/47536391944), commit 59cd862.
- Live verification: 22 published resources matched the built files exactly, including all 10 content routes, referenced images/styles, and all four PDFs. Custom missing-page response returned HTTP 404 with the new site navigation. Browser checks covered phone/desktop layouts, both themes, persisted theme after reload, retained section anchors, and Back to top.
- Legacy repository: renamed, local origin updated, README notice added, repository description corrected, and GitHub Actions disabled.
- Legacy Pages: unpublished in Safari and source branch set to None; GitHub confirmed the source was saved. API deactivation initially returned HTTP 422, so the setting was completed in GitHub’s interface.
- Legacy fork detachment/privacy/archive: pending user sign-in and final detachment confirmation. Detach only personal-website-legacy, then make it private and archive it; never detach or archive the new active repository.
