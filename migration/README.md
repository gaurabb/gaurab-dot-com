# Gaurabb.com migration inventory

Snapshot taken 16 December 2026 (Australia/Melbourne). Source is the connected WordPress.com site Random Thoughtz, blog ID 23997990, with gaurabb.com as its primary domain.

## Inventory

| Area | Finding | Evidence / next action |
| --- | --- | --- |
| Posts | 86 published, 2009–2026 | content-urls.csv contains IDs, titles, dates and exact paths. Phase 2.2 retrieved all 86 full posts and reconciled them against this inventory. |
| Pages | 3 published | /about/, /quick-searchesreferences/ and /wise-sayings-of-smart-peoples/. Preserve or explicitly redirect each path. |
| Media | 199 attachment records | media.csv and media.json include 153 source URLs and 46 records with no source URL. One missing-source record checked individually returned “Missing Attachment.” Investigate the remainder in an export. |
| URLs | 89 published post/page URLs | The IDs match the previously saved gaurabb-published-urls.csv. Preserve dated post paths and trailing slashes. The homepage currently serves the blog. |
| RSS | /feed/ must remain available | The public feed could not be fetched by the web tool in this session. Capture and compare the live XML before cutover, including GUIDs, dates and content. The preview generates a two-item RSS feed at /feed/. |
| Subscribers | 1 email subscriber, 2 WordPress Reader followers, 0 paid | WordPress follower statistics reported these counts. Newsletter subscriptions and email of new posts are enabled. No subscriber addresses were exported or transferred. Reader follows may remain tied to WordPress. |

The media inventory records attachment metadata, not downloaded files. The 46 missing source URLs must be reviewed. Some records may be obsolete attachment pages. The source file download was unavailable from this environment because DNS resolution failed. The recent article preview references the original featured image on WordPress.com. Two images in the legacy quotes page also remain remote until downloaded.

## Preview scope

- Portfolio at / with selected work and a link to Random Thoughtz.
- Archive at /random-thoughtz/ lists all 86 posts and links to their local migrated pages.
- All 86 local articles retain their exact original dated paths, including trailing slashes. The two original sample records remain unchanged.
- All three legacy pages are rendered at their original paths.
- /feed/ contains only the two preview articles. The production feed needs the full agreed set and must retain existing GUIDs where applicable.
- Secuarden is linked as a separate product. Its blog and content are outside this migration.

## Before cutover

1. Export WordPress content and media, retain an independent backup, and reconcile the 89 URLs against the export. Capture live RSS, current canonical URLs, redirects and attachment URLs. Check comments and embeds if they should be retained.
2. Phase 2.2 content migration is complete: all 86 articles are local with original publication dates, URLs and content. See [the Phase 2.2 report](phase-2.2-report.md) for verification and remaining legacy formatting review. Full RSS migration remains a separate follow-up.
3. Download source media, verify file type and hashes, and inspect missing-source records. Rewrite image links and srcset values to local assets. The included downloader is a starting point and does not resolve missing attachments or audit every embedded URL.
4. Decide how to handle newsletters. Astro on Cloudflare is the default. If browser-based editing and sending newsletters is a requirement, evaluate Ghost before committing. If using an external email service, export only eligible subscribers with consent and preserve unsubscribe state. Check WordPress Reader migration options separately.
5. Verify every legacy URL and media reference against the staged site, compare feed GUIDs and content with the live feed, and test the correct RSS content type. Check canonical tags, sitemap, redirects, accessibility and mobile layout. Remove staging noindex headers and metadata only for production.
6. Review the preview and obtain approval before any DNS changes. Keep WordPress active through cutover and verification, with a rollback plan. Cancel only after a separate decision.

## References

- WordPress.com subscriber management: https://wordpress.com/support/subscribers/
- Cloudflare Pages build settings: https://developers.cloudflare.com/pages/configuration/build-configuration/
