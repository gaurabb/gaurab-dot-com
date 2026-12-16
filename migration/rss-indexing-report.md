# Random Thoughtz production RSS and indexing

Implemented and verified locally, 17 December 2026 (Australia/Melbourne). **Not deployed, pushed or committed; no DNS or WordPress settings changed.**

## RSS behavior

- `/feed/` remains `https://gaurabb.com/feed/`, with an Atom self-link to that exact URL and RSS 2.0 XML.
- The feed uses the archive's shared published-post collection, orders by original UTC publication timestamp descending, and takes the newest **10**. Drafts and portfolio/legacy pages are excluded. The archive still contains all 86 published posts at unchanged dated paths.
- Titles, canonical article links, original publication timestamps and full body HTML are preserved. HTTP and HTTPS inside original GUIDs are retained exactly; GUIDs are not normalized to the current article URLs.
- The feed is publicly accessible and has `Content-Type: application/rss+xml; charset=utf-8` on both GET and HEAD. It remains noindex and is excluded from the sitemap.
- Astro remains pinned at **7.4.13**. Neither `package.json` nor the lockfile contains `@astrojs/rss`: the project already used its own XML serializer. The replacement keeps a single explicit `<guid>` per item, so no RSS helper can add a second link-derived GUID. Strict XML parsing and duplicate-GUID regression tests confirm this.

## Legacy continuity evidence and gaps

No pre-cutover WordPress feed snapshot or WXR export was found in the repository or Downloads. `preview/feed/index.xml` is the generated two-item Astro sample, so it was not used as legacy evidence. The WordPress export-status tool reports an export from 20 July 2017 with a download link that expired on 27 July 2017. No new export was requested.

The old `https://gbhat.wordpress.com/feed/` redirects to the current gaurabb.com feed, which already serves Astro's two-item sample. It therefore cannot establish the old feed's item limit or GUID flags.

Instead, a read-only WordPress REST query for site **23997990** returned explicit `guid.rendered` values, original dates and links for all **86** published posts. The source response and its provenance are saved in [wordpress-guid-source.json](inventory/wordpress-guid-source.json); the runtime mapping is `staging/src/data/feed-guids.json`. All IDs, canonical links and UTC timestamps were reconciled with the existing article snapshot before using the GUIDs. The owner explicitly approved using these recovered values and the default ten-item limit.

The ten current entries are IDs **911, 889, 876, 871, 862, 855, 799, 766, 712 and 699**. For example, post 911 retains `https://gaurabb.com/?p=911`, while 699 retains `http://gaurabb.com/?p=699`. These were read from the API, not constructed from IDs, slugs or the sample feed.

`isPermaLink="false"` follows the [standard WordPress RSS template](https://raw.githubusercontent.com/WordPress/WordPress/master/wp-includes/feed-rss2.php). **The historical item limit, custom GUID filters and exact historical isPermaLink flags cannot be independently verified without a pre-cutover feed snapshot.** Current explicit WordPress GUID strings are verified, but they are not represented as a recovered historical RSS snapshot.

**Missing GUID values: none among the 86 recovered posts or ten current feed entries.** Future entries without a recovered mapping use their stable canonical URL with `isPermaLink="true"`; this fallback is regression-tested.

## Live observations before the local fix

Saved response dates and findings are in [live-indexing-before.json](inventory/live-indexing-before.json). These are actual read-only requests to the live domain, not local emulation.

| Live route | Status | Robots/googlebot HTML | X-Robots-Tag | Canonical |
| --- | --- | --- | --- | --- |
| `/` | 200 | robots: noindex, nofollow; no googlebot meta | noindex, nofollow | Missing |
| `/random-thoughtz/` | 200 | robots: noindex, nofollow; no googlebot meta | noindex, nofollow | Missing |
| `/2026/01/01/ai-powered-pentesting-evolving-cybersecurity-strategies/` | 200 | robots: noindex, nofollow; no googlebot meta | noindex, nofollow | Correct HTTPS dated URL |
| `/2016/10/08/isc2-certified-cloud-security-professional-ccsp-my-take/` | 200 | robots: noindex, nofollow; no googlebot meta | noindex, nofollow | Correct HTTPS dated URL |
| `/2009/07/29/configuring-sql-server-2008-server-authentication-modes-3/` | 200 | robots: noindex, nofollow; no googlebot meta | noindex, nofollow | Correct HTTPS dated URL |

- Live `/feed/`: 200, correct RSS Content-Type, **two** items, `X-Robots-Tag: noindex, nofollow`.
- Live `/sitemap.xml`: **404**.
- Live `/robots.txt`: 200, a Cloudflare content-signals comment block, with no User-agent, Disallow or Sitemap directives in the captured body. There was no explicit Google crawl prohibition, but the HTML/header noindex directives blocked indexing.

**The live site has not received the local indexing fixes.** Deploying is explicitly outside this task.

## Local indexing policy

Because the same Worker serves gaurabb.com and workers.dev previews, a build-time production flag would incorrectly make both indexable. The new `worker.mjs` uses the request hostname and the explicit public-route inventory:

- On **gaurabb.com only**, successful responses for the 91 public HTML routes lose the staging `X-Robots-Tag` and robots/googlebot meta elements in the document head. The Worker uses Cloudflare's HTMLRewriter, leaving article bodies and media unchanged.
- Every public page has exactly one corresponding HTTPS canonical, including the previously missing homepage/archive canonicals.
- Production `/robots.txt` explicitly allows crawling and advertises `https://gaurabb.com/sitemap.xml`. The sitemap lists the homepage, archive, 86 articles and three legacy pages: **91 URLs**, excluding RSS.
- Every other hostname, including workers.dev and version previews, keeps noindex. Their robots.txt disallows crawling. Static build artifacts and the Node preview retain their noindex metadata and headers as a safe default.
- Unknown URLs stay 404/noindex. Conditional requests cannot reuse old, untransformed noindex HTML on the production hostname.

`wrangler.jsonc` now declares the Worker entrypoint, `ASSETS` binding and `run_worker_first: true`. Static assets alone cannot vary HTML meta tags by hostname. The feed Content-Type is set explicitly in the Worker as well as the static `_headers` file: [Cloudflare documents that Worker-generated responses need their headers set in code](https://developers.cloudflare.com/workers/static-assets/headers/).

The `www` hostname is not made independently indexable by this code. The existing www-to-apex redirect/domain setup remains outside this change. Plain Cloudflare Pages hosting of the static files would retain staging noindex and is not the production configuration being tested.

## Verification

Using Node **24.18.0**:

```sh
cd staging
npm run build
npm run verify
npm test
```

- Production build passes.
- Static verification passes: **86 articles, three legacy pages, 86 local archive entries, 94 routes, 997 local links, ten RSS items and 91 sitemap URLs**.
- XML is parsed in strict mode with pinned `sax@1.6.1`. Checks cover count/order, original timestamps, canonical item links, full body preservation, Atom self-link, exactly one GUID per item, exact matches to recovered source GUIDs and the expected flags.
- All **eight** regression tests pass. They start the actual Node preview server and pinned **Wrangler 4.173.1** local runtime, using the real Worker/assets configuration. Requests carrying the production hostname are dispatched locally by Wrangler; they are not requests to the live Worker.
- Both local servers return the correct RSS Content-Type for GET/HEAD at `/feed/`. The Node preview also serves sitemap XML with the correct XML Content-Type.
- All 91 production-host HTML routes were tested locally for robots/googlebot metadata, X-Robots-Tag and exact canonicals. Staging/version/other-host previews retain noindex, and production/preview robots behavior differs correctly. The served archive still has 86 entries.
- Negative tests reject duplicate or changed GUIDs. Missing future GUID fallback, nonexistent routes, trailing-slash redirects and old conditional-cache requests are covered.
- `git diff --check` passes. Original post/sample/page datasets, portfolio copy, article paths, styles and media were not modified; the portable preview was not regenerated.

**Not verifiable locally:** Cloudflare's post-deployment edge response headers, dashboard Transform/Redirect/Cache Rules, managed robots.txt additions, Access configuration and actual search-engine indexing state. The local Worker headers and HTML transformation are verified; the updated live responses must be rechecked only after a separately authorized deployment. No claim is made that Google has indexed the pages.

## Changed files

| Area | Files |
| --- | --- |
| Feed and published collection | `staging/src/pages/feed/index.ts`, `staging/src/data/feed.mjs`, `staging/src/data/feed-guids.json`, `staging/src/data/posts.mjs`, `staging/src/pages/random-thoughtz.astro` |
| Indexing and Cloudflare routing | `staging/worker.mjs`, `staging/wrangler.jsonc`, `staging/public/_headers`, `staging/public/robots.txt`, `staging/src/layouts/Site.astro`, `staging/src/data/public-routes.mjs`, `staging/src/pages/sitemap.xml.ts` |
| Local verification | `staging/scripts/verify-rss.mjs`, `staging/scripts/verify.mjs`, `staging/scripts/serve.mjs`, `staging/tests/feed-indexing.test.mjs`, `staging/package.json`, `staging/package-lock.json`, `.gitignore` |
| Documentation and evidence | `README.md`, `migration/README.md`, this report, `migration/inventory/wordpress-guid-source.json`, `migration/inventory/live-indexing-before.json` |
