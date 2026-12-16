# Gaurab Bhattacharjee — portfolio migration

## Review the preview

Open preview/index.html in a browser. This portable copy includes the portfolio, archive, two articles and legacy pages. The original featured image and two legacy page images still depend on WordPress.com. The archive links to live WordPress for the 84 posts not yet migrated.

For the actual Astro routes, use Node 22.23.4 or newer.

    cd staging
    npm install
    npm run build
    npm run verify
    npm run preview

The local preview serves at http://127.0.0.1:4321/. A local server could not be started in the managed execution environment because socket binding was denied. The portable preview works without a server.

## Files

- staging/ — Astro source, static build configuration, verification and preview scripts
- preview/ — portable browser review copy, generated with npm run export-preview from staging
- migration/inventory/ — content URL and media inventories
- migration/README.md — findings, dependencies and cutover checklist
- migration/fetch-media.mjs — optional media downloader for a network-enabled environment

From the project root, run node migration/fetch-media.mjs for the recent article's featured image, or add --all for all source URLs. Review the resulting media map and failures, rebuild, and inspect all embedded links. The downloader does not handle missing attachment URLs.

## Cloudflare staging

The static build is prepared for Cloudflare Pages with root directory staging, build command npm run build, and output directory dist. A Cloudflare staging deployment has not been created. The build currently sets noindex and nofollow for review. Keep those settings during staging and remove them deliberately before production.

No DNS, domain registration, WordPress settings, subscriptions or billing have been changed.
