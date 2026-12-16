# Phase 2.2 — published post migration

Completed 16 December 2026 against WordPress.com site **23997990** (gaurabb.com).

## Retrieval and preservation

- Retrieved the published-post list through the connected WordPress plugin: 86 records, one page at `per_page=100`. Retrieved full rendered content individually for all 86 IDs with `context=view`.
- Saved the full source HTML, source ID, title, local and UTC publication dates, original URL/slug, modification date, excerpt, featured-media ID, author, category/tag IDs and other returned post metadata in `staging/src/data/wordpress-posts.json`.
- Retrieved all 104 category records (two pages) and 32 tags (one page) into `taxonomies.json`. Every category/tag ID used by these posts resolves in that snapshot.
- The existing `samples.json` records for 911 and 699 are unchanged. Their bodies and titles exactly match the retrieved source. `posts.mjs` overlays those samples by ID, yielding exactly 86 unique articles, not 88.
- All IDs, titles, original paths and publication dates reconcile with `content-urls.csv`. The actual date range is **29 July 2009–1 January 2026**; the earlier 2010 start-date description was inaccurate.
- Three legacy pages remain at their existing paths. Secuarden's product blog is outside this dataset and was not accessed or migrated.

**Inaccessible source posts: none. Inventory mismatches: none.**

## Local behavior and validation

- All 86 articles render at their original dated paths with trailing slashes. Archive entries and the homepage's selected writing link locally.
- Original body HTML is preserved in the snapshot. The existing renderer demotes the body H1 in post 911 to H2 beneath the article title; script removal and optional media-map substitution remain in place. No imported post contains a script element, and the media map remains empty.
- Improved document-title entity decoding for older titles, and added responsive overflow handling for legacy tables and the two YouTube embeds. Article wording, code and media URLs were not rewritten.
- `npm run build` passes under Node **24.18.0**.
- `npm run verify` passes: **86 article paths, three legacy page paths, 86 local archive links, 92 total routes including the homepage/archive/feed, and 997 local links**. It also checks unique IDs/paths, publication metadata, taxonomy references, canonical URLs and complete rendered article bodies.
- `python3 migration/audit-posts.py` reconciles the CSV inventory and regenerates the media and formatting reports without network access.
- `/feed/` remains available with exactly **two sample items**. This is not a complete production feed. The archive explicitly identifies it as a preview; full RSS content/GUID migration remains a separate task.

**Local route failures: none.** These are generated-output checks, not a public deployment or an external-link availability test.

## Phase 2.3 media handoff

See [post-media-references.csv](inventory/post-media-references.csv) for each exact decoded media URL, referencing post IDs, attribute/use and any exact match to an existing media attachment record. URLs with different size/query parameters are retained separately. This report covers the 86 posts, including the existing featured image; it does not replace the separate legacy-page media review.

| Host | Unique media/embed URLs |
| --- | ---: |
| gbhat.wordpress.com | 173 |
| i0.wp.com | 23 |
| lh3.ggpht.com | 4 |
| lh4.ggpht.com | 7 |
| lh5.ggpht.com | 5 |
| lh6.ggpht.com | 5 |
| www.youtube.com | 2 |
| go.microsoft.com | 1 |
| **Total** | **220** |

The source contains **93 inline image elements** and one featured-image reference. The report also includes `srcset` variants, linked image/document downloads and iframe URLs. **62 URLs use HTTP**, across 21 posts; these need review for HTTPS/mixed-content behavior in Phase 2.3. Remote URL availability was not checked, and no media was downloaded, changed or relinked. Existing WordPress media dependencies remain.

## Formatting review items

The machine-readable [content audit](inventory/post-content-audit.json) lists affected IDs.

- YouTube embeds: posts **303 and 309**. Original URLs/attributes are retained; playback still depends on YouTube.
- Legacy tables: **12 posts**; old `<font>` markup: **10 posts**; `<pre>` code blocks: **7 posts**. Source formatting is preserved, with horizontal overflow support for tables/code. A visual editorial review of older markup remains useful; no full browser-by-browser visual audit was performed.
- Images without descriptive alt text occur in **26, 214 and 215**. No replacement alt text was invented.
- No unexpanded WordPress shortcodes, script elements, inline event handlers, JavaScript URLs, object/embed elements or missing featured-media source URLs were detected in the retrieved bodies.
- Some posts intentionally consist of short text and links to external articles. Those source bodies are preserved as returned; external articles were not substituted or reconstructed.

## Scope boundaries

No commits, public deployment, DNS changes, WordPress writes, media downloads, subscription changes or cancellation actions were performed. Existing `preview/` files were not regenerated, preserving local preview edits. Samples, legacy-page data, original inventories, media map and feed source remain unchanged.
