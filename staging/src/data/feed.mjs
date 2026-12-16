import { posts } from './posts.mjs';
import guids from './feed-guids.json' with { type: 'json' };
import { plainTitle } from './title.mjs';

// No verifiable pre-cutover feed snapshot exists; use the requested fallback.
export const FEED_LIMIT = 10;
export const FEED_URL = 'https://gaurabb.com/feed/';
export const RSS_CONTENT_TYPE = 'application/rss+xml; charset=utf-8';
export const feedPosts = [...posts]
  .sort((a, b) => Date.parse(b.dateGmt + 'Z') - Date.parse(a.dateGmt + 'Z') || b.id - a.id)
  .slice(0, FEED_LIMIT);

export function guidFor(post) {
  return guids[post.id] ?? { value: post.source, isPermaLink: true, source: 'canonical-fallback' };
}

const escapeXml = value => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const cdata = value => '<![CDATA[' + value.replace(/]]>/g, ']]]]><![CDATA[>') + ']]>';

// This repo does not use @astrojs/rss. Emit one explicit GUID per item, avoiding
// helper-generated link GUIDs alongside recovered legacy identifiers.
export function renderFeed() {
  const items = feedPosts.map(post => {
    const guid = guidFor(post);
    return `<item><title>${escapeXml(plainTitle(post.title))}</title><link>${escapeXml(post.source)}</link><guid isPermaLink="${guid.isPermaLink}">${escapeXml(guid.value)}</guid><pubDate>${new Date(post.dateGmt + 'Z').toUTCString()}</pubDate><description>${cdata(post.html)}</description></item>`;
  }).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>Random Thoughtz</title><link>https://gaurabb.com/random-thoughtz/</link><description>Writing by Gaurab Bhattacharjee</description><language>en</language><atom:link href="${FEED_URL}" rel="self" type="application/rss+xml"/>${items}</channel></rss>`;
}
