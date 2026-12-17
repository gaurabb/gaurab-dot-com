# Editing articles

Edit the body in a Markdown file here. For example:

`876-building-strong-security-foundations.md`

The number at the start identifies the existing published WordPress post. Its title,
publication date, canonical URL and RSS GUID remain unchanged. No JSON edits are
needed for body changes. Article pages and RSS both read the edited body.

Write ordinary Markdown:

```markdown
An opening paragraph with **bold** and *italic* text.

## Authentication and application design

Explain the idea here.

- First point
- Second point

[Link text](https://example.com/)
```

Use `##` for section headings; the page already displays the article title. HTML
also works for existing embeds, tables, or links with attributes such as
`target="_blank"`. There is no need to escape quotes or encode line breaks.
These are trusted, repository-authored files; do not paste untrusted executable HTML.

From `staging/`, run `npm run dev` and open the article's original local route.
Saving the Markdown file updates the development site. Your editor's Markdown
preview can display the file as formatted text while you write.

All 86 published articles have a file here, named `<post-id>-<slug>.md`.
Open the matching file directly to edit any article. Ordinary prose uses Markdown;
complex tables, code, media and links with special attributes retain embedded HTML
so their original content and behavior survive conversion.

Each post must have one `.md` file. Unknown IDs, duplicate files and empty bodies
fail the build; verification also checks that all 86 posts have files. Keep filenames
and IDs unchanged. Titles, dates, categories, tags and routes remain in the existing
JSON metadata; this workflow edits article bodies without changing their URLs.

The importer `node scripts/migrate-post-files.mjs` can recreate missing files from
the imported snapshot, but never overwrites an existing file. Do not delete an edited
file to regenerate it unless you intend to discard your edits.

Before publishing, run `npm run build`, `npm run verify` and `npm test`.
Commit and push the Markdown file with the source code. Changes in `preview/`
and `dist/` are generated output and are not the article source.

## New posts after WordPress

New article metadata is stored in `staging/src/data/new-posts.json`; keep the
WordPress migration snapshots unchanged. Add a unique local numeric ID (starting
at 1000001), title, slug, dated HTTPS link, publication date and UTC `date_gmt`,
with `status: "publish"`, `type: "post"`, categories and tags. Write the body in
`<id>-<slug>.md` here. Local IDs are not WordPress source IDs. New posts use their
canonical URL as their RSS GUID; never change that URL after publishing.
The archive, RSS, sitemap and production indexing policy include published new
posts automatically. Homepage selections are in `src/pages/index.astro`.

## Social link previews

Article social descriptions prefer the metadata `summary`, then the imported
`excerpt`, then a plain-text body excerpt. Descriptions under 100 characters fall
back to the next source. These values do not change the visible article body.
For new articles, optionally set `socialImage` in `src/data/new-posts.json` to a
public HTTPS image URL or a root-relative asset path such as `/brand/custom.png`.
Relative asset paths become absolute URLs on `https://gaurabb.com`; without an
override, all pages use `/brand/social-card.png`.
