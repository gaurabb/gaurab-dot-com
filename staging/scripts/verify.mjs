import { topicPaths, validateTopics } from '../src/data/topics.mjs';
import { readFile, stat, readdir } from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { posts } from '../src/data/posts.mjs';
import { verifyFeed, parseXml, children, only } from './verify-rss.mjs';
import { publicPaths, PRODUCTION_ORIGIN } from '../src/data/public-routes.mjs';
validateTopics(posts);
const root = path.resolve('dist');
const pages = JSON.parse(await readFile('src/data/pages.json','utf8'));
const inventory = JSON.parse(await readFile('src/data/inventory.json','utf8'));
const sourcePosts = JSON.parse(await readFile('src/data/wordpress-posts.json','utf8'));
const taxonomies = JSON.parse(await readFile('src/data/taxonomies.json','utf8'));
const newPosts = JSON.parse(await readFile('src/data/new-posts.json', 'utf8')).filter(p => p.status === 'publish' && p.type === 'post');
const expectedPosts = [...inventory.filter(p => p.kind === 'post'), ...newPosts.map(p => ({...p, path: new URL(p.link).pathname}))];
assert.equal(sourcePosts.filter(p => p.status === 'publish' && p.type === 'post').length, 86, 'Preserve all migrated posts');
assert.equal(posts.length, expectedPosts.length, 'Expected all published posts');
assert.equal(pages.length, 3, 'Expected all three legacy pages');
assert.equal(new Set(posts.map(p => p.id)).size, expectedPosts.length, 'Duplicate post IDs');
assert.equal(new Set(posts.map(p => p.path)).size, expectedPosts.length, 'Duplicate post paths');
assert.deepEqual(posts.map(p => p.id).sort((a,b)=>a-b), expectedPosts.map(p=>p.id).sort((a,b)=>a-b));
for (const post of posts) {
  const original = expectedPosts.find(p => p.id === post.id);
  const source = [...sourcePosts, ...newPosts].find(p => p.id === post.id);
  assert.equal(source.status, 'publish');
  assert.equal(source.type, 'post');
  assert.equal(post.path, original.path, `Changed path for ${post.id}`);
  assert.equal(post.source, original.link, `Changed source URL for ${post.id}`);
  assert.equal(post.date, original.date, `Changed date for ${post.id}`);
  assert.equal(post.dateGmt, source.date_gmt, `Changed UTC date for ${post.id}`);
  assert.equal(post.title, source.title, `Changed title for ${post.id}`);
  assert(post.contentFile, `Missing Markdown file for ${post.id}`);
  assert(post.html.trim(), `Empty body for ${post.id}`);
  assert(/^\/\d{4}\/\d{2}\/\d{2}\/[^/]+\/$/.test(post.path), `Invalid dated path for ${post.id}`);
  for (const taxonomy of ['categories', 'tags']) {
    assert.deepEqual(post[taxonomy], source[taxonomy]);
    for (const id of post[taxonomy]) assert(taxonomies[taxonomy].some(term => term.id === id), `Missing ${taxonomy} term ${id}`);
  }
}
for (const page of pages) {
  assert.equal(page.link, inventory.find(p => p.kind === 'page' && p.id === page.id)?.link);
}
const expected = ['/', '/random-thoughtz/', ...topicPaths, '/feed/', '/sitemap.xml', '/robots.txt', ...posts.map(p=>p.path), ...pages.map(p=>new URL(p.link).pathname)];
assert.equal(new Set(expected).size, expected.length, 'Colliding routes');
async function existsRoute(route) {
  const file = path.extname(route) ? path.join(root, route) : path.join(root, route, 'index.html');
  try { return (await stat(file)).isFile(); } catch { return false; }
}
for (const route of expected) assert(await existsRoute(route), 'Missing route ' + route);
const archive = await readFile('dist/random-thoughtz/index.html', 'utf8');
const archiveLinks = [...archive.matchAll(/<a\b[^>]*class="archive-item"[^>]*href="([^"]+)"/g)].map(match => match[1]);
assert.deepEqual(archiveLinks, posts.map(p => p.path), 'Archive must link to each local post exactly once in date order');
assert(!archive.includes('Preview includes two migrated posts'), 'Outdated archive preview wording');
assert(!archive.includes('Full RSS migration is still pending'), 'Outdated RSS notice');
for (const post of posts) {
  const html = await readFile(path.join(root, post.path, 'index.html'), 'utf8');
  assert(html.includes(`datetime="${post.date}"`), `Missing publication date for ${post.id}`);
  assert(html.includes(`href="${post.source}"`), `Missing canonical URL for ${post.id}`);
  // The renderer only demotes body H1 headings for the surrounding article H1.
  const body = post.html.replace(/<h1(\s|>)/gi, '<h2$1').replace(/<\/h1>/gi, '</h2>');
  assert(html.includes(body), `Incomplete rendered body for ${post.id}`);
}
const feed = await readFile('dist/feed/index.html','utf8');
const feedCount = verifyFeed(feed);
assert.deepEqual([...publicPaths].sort(), ['/', '/random-thoughtz/', ...topicPaths, ...posts.map(p=>p.path), ...pages.map(p=>new URL(p.link).pathname)].sort());
const sitemap = parseXml(await readFile('dist/sitemap.xml', 'utf8'));
assert.equal(sitemap.name, 'urlset');
assert.equal(sitemap.attributes.xmlns, 'http://www.sitemaps.org/schemas/sitemap/0.9');
const locations = children(sitemap, 'url').map(node => only(node, 'loc').text);
assert.deepEqual(locations, publicPaths.map(route => PRODUCTION_ORIGIN + route));
assert.equal(new Set(locations).size, locations.length);
assert(!locations.includes(PRODUCTION_ORIGIN + '/feed/'));
for (const route of publicPaths) {
  const html = await readFile(path.join(root, route, 'index.html'), 'utf8');
  assert(html.includes(`rel="canonical" href="${PRODUCTION_ORIGIN}${route}"`), `Missing canonical for ${route}`);
  assert(html.includes('name="robots" content="noindex, nofollow"'), 'Static previews must remain noindex');
}
let checked = 0;
async function walk(dir) {
  for (const item of await readdir(dir, {withFileTypes:true})) {
    const full = path.join(dir,item.name);
    if (item.isDirectory()) await walk(full);
    else if (item.name.endsWith('.html') && full !== path.join(root,'feed/index.html')) {
      const html = await readFile(full,'utf8');
      for (const match of html.matchAll(/\bhref="([^"]+)"/g)) {
        const href = match[1].replace(/&amp;/g,'&');
        if (!href.startsWith('/') || href.startsWith('//')) continue;
        const target = href.split(/[?#]/)[0];
        if (!target) continue;
        assert(await existsRoute(target), 'Broken local link ' + target + ' in ' + full);
        checked++;
      }
    }
  }
}
await walk(root);
console.log('Verified ' + posts.length + ' articles, ' + pages.length + ' legacy pages, ' + archiveLinks.length + ' local archive entries, ' + expected.length + ' routes and ' + checked + ' local links. RSS: ' + feedCount + ' items with verified GUIDs. Sitemap: ' + locations.length + ' canonical public URLs.');
