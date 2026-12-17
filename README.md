# Gaurab Bhattacharjee — portfolio migration

## Review the preview

The Astro source includes the portfolio, all 86 WordPress articles and the three legacy pages. The archive links to local articles at their original dated URLs. `/feed/` contains the ten newest published articles, with original WordPress GUIDs and publication timestamps. Media remains remote pending Phase 2.3.

Use the Astro server below to review the current migration. Any existing `preview/` copy may be older and has deliberately been left untouched to preserve local edits. After preserving those edits, `npm run export-preview` from `staging/` regenerates the portable copy from the latest build and replaces the entire `preview/` directory.

For the actual Astro routes, use Node 22.23.4 or newer.

    cd staging
    npm install
    npm run build
    npm run verify
    npm test
    npm run preview

The local preview serves at http://127.0.0.1:4321/. `npm test` starts temporary local Node and Cloudflare servers; it needs permission to bind localhost ports but does not deploy. Static artifacts and local previews remain noindex.

## Files

For article body edits, use Markdown files in **`staging/posts/`**. The foundations article is in `876-building-strong-security-foundations.md`. All 86 published posts have a file named `<post-id>-<slug>.md`; open the matching file directly without copying JSON. See [the editing guide](staging/posts/README.md). Saving a post file updates the Astro development preview; the same content is used in RSS.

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
- migration/rss-indexing-report.md — RSS continuity evidence, live indexing observations and local verification
- staging/worker.mjs — production-host indexing policy and RSS response headers

From the project root, run node migration/fetch-media.mjs for the recent article's featured image, or add --all for all source URLs. Review the resulting media map and failures, rebuild, and inspect all embedded links. The downloader does not handle missing attachment URLs.

## Cloudflare staging

The `gaurabb-staging` Cloudflare Workers project serves the static build using `staging/wrangler.jsonc`. Configure its Git build with:

- Root directory: `staging`
- Build command: `npm run build && npm run verify`
- Deploy command: `npx wrangler deploy --config wrangler.jsonc`
- Build environment variable: `NODE_VERSION=24.18.0`

The Wrangler configuration serves `dist/` through `worker.mjs`, with an `ASSETS` binding and `run_worker_first: true`. This preserves trailing-slash routes, returns 404 for missing assets, and sets the RSS Content-Type. No Astro Cloudflare adapter is needed. Keep this configuration: automatic Astro setup can install an incompatible adapter.

The Worker removes staging robots metadata and the `X-Robots-Tag` only for successful public HTML pages on **gaurabb.com**. It serves crawlable production `robots.txt` and a sitemap containing all 91 public HTML routes. Workers.dev, version previews, other hosts and local static previews retain noindex. The feed is public but excluded from the sitemap and marked noindex.

Static Pages/direct-file hosting will retain staging noindex: production indexing now depends on the Worker entrypoint. Local runtime tests verify this behavior, but Cloudflare zone-level rules and managed robots modifications must be checked again after an explicitly authorized deployment. See the RSS/indexing report for the current live findings; these changes have not been deployed.

No DNS, domain registration, WordPress settings, subscriptions or billing have been changed.
