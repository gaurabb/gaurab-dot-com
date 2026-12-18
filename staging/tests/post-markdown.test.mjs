import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { compilePostFiles } from '../src/data/post-markdown.mjs';
import newPosts from '../src/data/new-posts.json' with { type: 'json' };
import { posts } from '../src/data/posts.mjs';
import { renderFeed } from '../src/data/feed.mjs';
import { parseXml, children, only } from '../scripts/verify-rss.mjs';

test('Markdown supports formatted prose and preserves embedded HTML', () => {
  const files = compilePostFiles({ '876-example.md': '## A heading\n\nA **bold** statement.\n\n- First\n- Second\n\n[Link](https://example.com/)\n\n<iframe src="https://example.com/video"></iframe>' }, new Set([876]));
  const body = files.get(876).html;
  for (const expected of ['<h2>A heading</h2>', '<strong>bold</strong>', '<li>First</li>', 'href="https://example.com/"', '<iframe src="https://example.com/video"></iframe>']) assert(body.includes(expected));
});

test('unknown IDs, duplicate files and empty bodies fail instead of silently changing routes', () => {
  assert.throws(() => compilePostFiles({ '999-unknown.md': 'Text' }, new Set([876])), /Unknown published post ID/);
  assert.throws(() => compilePostFiles({ '876-one.md': 'One', '876-two.md': 'Two' }, new Set([876])), /More than one/);
  assert.throws(() => compilePostFiles({ '876-empty.md': '  ' }, new Set([876])), /Empty post file/);
});

test('the article and RSS use the Markdown file without changing its identity', () => {
  const post = posts.find(post => post.id === 876);
  const markdown = readFileSync(new URL('../posts/876-building-strong-security-foundations.md', import.meta.url), 'utf8');
  const expected = compilePostFiles({ '876-building-strong-security-foundations.md': markdown }, new Set([876])).get(876).html;
  assert.equal(post.html, expected);
  assert.equal(post.path, '/2023/04/05/building-strong-security-foundations/');
  assert.equal(post.dateGmt, '2023-04-06T03:16:20');
  const channel = only(parseXml(renderFeed()), 'channel');
  const item = children(channel, 'item').find(item => only(item, 'link').text === post.source);
  assert.equal(only(item, 'description').text, expected);
  assert.equal(only(item, 'guid').text, 'https://gaurabb.com/?p=876');
  assert.equal(only(item, 'guid').attributes.isPermaLink, 'false');
});


test('all published articles render their own Markdown file', () => {
  assert.equal(posts.length, 86 + newPosts.filter(p => p.status === 'publish' && p.type === 'post').length);
  assert.equal(new Set(posts.map(post => post.contentFile)).size, posts.length);
  for (const post of posts) {
    assert(post.contentFile, `Missing file for ${post.id}`);
    const name = post.contentFile.split('/').at(-1);
    const body = readFileSync(new URL(`../posts/${name}`, import.meta.url), 'utf8');
    assert.equal(post.html, compilePostFiles({ [name]: body }, new Set([post.id])).get(post.id).html);
  }
});

test('HTML conversion retains literal code, numbering, tables and media attributes', async () => {
  const { htmlToMarkdown, contentSignature } = await import('../scripts/html-to-markdown.mjs');
  const { marked } = await import('marked');
  const html = '<p>1) Use &lt;username&gt;.</p><p>A <strong>bold</strong> paragraph.</p><pre>\n\ncode &lt;example&gt;\n</pre><table>\n<tr><td>Cell</td></tr>\n</table><p><a href="https://example.com" target="_blank"><img src="https://example.com/image.png" width="100"></a></p>';
  const markdown = htmlToMarkdown(html);
  assert(markdown.includes('**bold**'));
  assert.deepEqual(contentSignature(marked.parse(markdown)), contentSignature(html));
});

test('AI infrastructure article remains featured and retains its canonical RSS GUID', () => {
  const post = posts.find(post => post.id === 1000001);
  assert.equal(post.date, '2026-10-05T00:00:00');
  assert.equal(post.dateGmt, '2026-10-04T13:00:00');
  const home = readFileSync(new URL('../dist/index.html', import.meta.url), 'utf8');
  assert([...home.matchAll(/class="article-strip" href="([^"]+)"/g)].some(match => match[1] === post.path));
  const item = children(only(parseXml(renderFeed()), 'channel'), 'item').find(item => only(item, 'link').text === post.source);
  assert.equal(only(item, 'link').text, post.source);
  assert.equal(only(item, 'guid').text, post.source);
  assert.equal(only(item, 'guid').attributes.isPermaLink, 'true');
  assert.equal(only(item, 'pubDate').text, 'Sun, 04 Oct 2026 13:00:00 GMT');
});
