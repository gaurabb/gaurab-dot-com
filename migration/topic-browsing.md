# Random Thoughtz topic browsing

Implemented locally on 19 December 2026. No commit, push or deployment performed.

## Editorial model and navigation

`staging/src/data/topics.mjs` contains the six topic definitions and a typed mapping
keyed by stable post ID. Every published article has exactly one `primary` value;
optional `secondaryTags: string[]` are supported without adding primary memberships.
WordPress categories and tags remain untouched. Counts come from the actual published
collection, not a fixed public snapshot count.

All remains `/random-thoughtz/`, newest first. Filter URLs use
`/random-thoughtz/topic/<topic-id>/`. Developer Notebook and Career & Learning are in
the native More topics disclosure, which stays open when either is selected. Rows
are never inside a disclosure. All articles are ordinary links; no pagination or
JavaScript is needed for this text-only list. The six new routes are included in the
existing sitemap/public-route registry so the Worker applies the existing production
indexing policy. Article routes and canonicals are unchanged.

| Primary topic | Current count |
| --- | ---: |
| Security Leadership | 5 |
| AI & Security | 4 |
| Security Engineering | 23 |
| Field Notes | 35 |
| Developer Notebook | 17 |
| Career & Learning | 5 |
| All | 89 |

Homepage Start here links, in order: sensitive-repository coding-agent rollout
(1000003), PyTorch/API essay (1000001), STRIDE/CIA3A reference (323). The full archive
link is retained; other portfolio sections are unchanged.

## Ambiguous classifications selected for review

| IDs / articles | Choice | Reading intent |
| --- | --- | --- |
| 676 SANS State of Application Security; 433 BSIMM4; 243 HP Cyber Risk Report | Security Leadership | Programme benchmarking, priorities and investment context rather than a control implementation. The short HP report link could also fit Career & Learning. |
| 648 custom ClamAV signature for windowpromo.exe | Field Notes | A specific investigation and practical signature recipe, although it also teaches a security control. |
| 495 GameSec/Unity3D; 359 MVC encoding; 170 validateRequest; 182 IE/XSS; 214 Silverlight/XSS | Security Engineering | Security boundaries, encoding and input handling are the reason to read, despite framework/version-specific examples. |
| 518 CORS; 211 SQL injection exercise | Security Engineering | Examples teach reusable controls/attack mechanics rather than general programming exercises. |
| 172 Yahoo! paranoids note | Security Engineering | Error-message information disclosure, despite the personal-opinion title. |
| 188 SDL Threat Modeling Tool demo; 303 IPSec talk | Security Engineering | Threat modeling and network security learning rather than a conference reflection. |
| 183 IE8 vulnerabilities | Field Notes | A version-specific patch/CVE reference rather than a reusable control explanation. |
| 193 C++ compilation error | Field Notes | Resolves a specific syntax error; the linked-list subject is incidental. |
| 176/177 Entity Framework 4.0; 205 SQL Server protocols; 217 SQL authentication modes; 309 Terminal Services | Field Notes | Version-specific configuration, behavior and troubleshooting. |
| 474 Rails routes/resources | Developer Notebook | Explains a language/framework example; not a setup failure. |

## Validation

- Production build passed: 100 HTML pages (including six new topic pages).
- `npm run verify` passed: all 89 articles, three legacy pages, 89 All entries,
  103 routes, 1,622 local links and 100 sitemap URLs.
- `npm test`: 20 passed. New topic tests validate complete unique coverage, every
  filtered list/order/label, active links, secondary topics, requested examples and
  exactly three homepage links. Existing tests exercise canonicals, Cloudflare
  production/preview indexing, legacy RSS identifiers, 404s and trailing-slash redirects.
- Pre/post serialized article records match exactly: IDs, URLs, slugs, dates,
  titles, bodies, categories, tags and all other article fields are unchanged.
- Generated RSS is byte-identical to the pre-change feed; SHA-256:
  `63764d141b6229752764e7aaf03ab6d5b1b08ccde409c161a9f820eb13f7a8ea`.
- Headless Chrome at 1280×900 and 375×812 with JavaScript disabled: no horizontal
  overflow; three primary filters, both secondary filters, keyboard disclosure,
  browser Back, and homepage links passed. Screenshots visually inspected.
- Existing light colour scheme and favicon theme behavior retained. No new dependencies.

## Adding another post

Add its ID to `postTopics` with one of the six topic IDs. An unknown or missing
assignment raises an explicit build/verification error instead of silently dropping
an article. All is sourced directly from `posts`, never reconstructed from the map.
Secondary tags are optional metadata and do not affect filtering.

## Local review

From `staging/`, run `npm run dev` and open `/random-thoughtz/`, or run
`npm run preview` after building. For example, review
`/random-thoughtz/topic/security-leadership/`, `/random-thoughtz/topic/ai-security/`
and `/random-thoughtz/topic/field-notes/`. No known functional issues remain;
the editorial choices above can be adjusted in the mapping without editing articles.
