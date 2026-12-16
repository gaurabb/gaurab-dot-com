# Gaurab Bhattacharjee — portfolio migration

## Review the preview

The Astro source now includes the portfolio, all 86 WordPress articles and the three legacy pages. The archive links to local articles at their original dated URLs. Media remains remote pending Phase 2.3, and `/feed/` remains a two-item preview pending the separate RSS migration.

Use the Astro server below to review the current migration. Any existing `preview/` copy may be older and has deliberately been left untouched to preserve local edits. After preserving those edits, `npm run export-preview` from `staging/` regenerates the portable copy from the latest build and replaces the entire `preview/` directory.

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
- staging/src/data/wordpress-posts.json — full published content and metadata retrieved from site 23997990
- staging/src/data/posts.mjs — combines the snapshot with the two preserved samples for article routes
- staging/src/data/taxonomies.json — category and tag names, slugs and IDs
- migration/phase-2.2-report.md — migration results, validation and media follow-up
- migration/audit-posts.py — offline inventory reconciliation and media reference report generation

From the project root, run node migration/fetch-media.mjs for the recent article's featured image, or add --all for all source URLs. Review the resulting media map and failures, rebuild, and inspect all embedded links. The downloader does not handle missing attachment URLs.

## Cloudflare staging

The `gaurabb-staging` Cloudflare Workers project serves the static build using `staging/wrangler.jsonc`. Configure its Git build with:

- Root directory: `staging`
- Build command: `npm run build && npm run verify`
- Deploy command: `npx wrangler deploy --config wrangler.jsonc`
- Build environment variable: `NODE_VERSION=24.18.0`

The Wrangler configuration explicitly uploads `dist/` as static assets, preserves trailing-slash routes and returns 404 for missing assets. No Astro Cloudflare adapter or Worker entrypoint is needed. Without this configuration, Wrangler's automatic Astro setup attempts to install an adapter and can fail on incompatible peer dependencies.

Cloudflare Pages is also supported with root directory `staging`, build command `npm run build && npm run verify`, and output directory `dist`; Pages does not use the Workers deploy command above.

The build sets noindex and nofollow for review. Keep those settings during staging and remove them deliberately before production. Deployment success still needs to be confirmed in Cloudflare; do not attach the production domain during staging.

No DNS, domain registration, WordPress settings, subscriptions or billing have been changed.
