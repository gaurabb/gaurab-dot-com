# Gaurab Bhattacharjee — portfolio migration

## One working copy

Edit only the source in this repository. The homepage is **`staging/src/pages/index.astro`**.
Shared navigation and branding live in `staging/src/layouts/Site.astro`, styles in
`staging/src/styles/site.css`, and article bodies in `staging/posts/`.

For live preview, use Node 22.23.4 or newer and run:

```sh
cd staging
npm install
npm run dev
```

Open the localhost URL printed by Astro. Saving source files refreshes the page.
Cloudflare builds this same source from Git; it deploys the generated `staging/dist/` output.
The directory name `staging` does not mean a separate copy of the homepage.

Do not edit `preview/index.html`, `staging/dist/index.html`, or copies under
`Documents/ChatGPT/`. They are generated snapshots, not deployment sources.
Existing preview folders are retained to avoid deleting local work. `export-preview`
is only for creating a disposable offline snapshot, never for editing the site.

Before committing changes:

```sh
npm run build
npm run verify
npm test
```

The site includes all 86 WordPress articles, three legacy pages and the ten-item RSS
feed. Local previews remain noindex; the Worker applies the production indexing policy.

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

The homepage writing section automatically shows the four newest published articles
by publication date. Adding post metadata, Markdown and its primary topic is enough;
there is no separate homepage list to maintain.
