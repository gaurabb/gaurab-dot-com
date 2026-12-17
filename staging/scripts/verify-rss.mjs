import assert from 'node:assert/strict';
import sax from 'sax';
import sourcePosts from '../src/data/wordpress-posts.json' with { type: 'json' };
import newPosts from '../src/data/new-posts.json' with { type: 'json' };
import legacy from '../../migration/inventory/wordpress-guid-source.json' with { type: 'json' };
import { posts } from '../src/data/posts.mjs';

export function parseXml(xml) {
  const parser = sax.parser(true, { trim: false, normalize: false, strictEntities: true });
  const stack = [];
  let root;
  parser.onopentag = tag => {
    const node = { name: tag.name, attributes: tag.attributes, children: [], text: '' };
    if (stack.length) stack.at(-1).children.push(node);
    else { assert(!root, 'Multiple XML roots'); root = node; }
    stack.push(node);
  };
  parser.ontext = parser.oncdata = text => { if (stack.length) stack.at(-1).text += text; };
  parser.onclosetag = () => stack.pop();
  parser.ondoctype = () => { throw new Error('Unexpected XML DTD'); };
  parser.write(xml).close();
  assert(root, 'Missing XML root');
  return root;
}

export const children = (node, name) => node.children.filter(child => child.name === name);
export function only(node, name) {
  const matches = children(node, name);
  assert.equal(matches.length, 1, `Expected exactly one ${name} in ${node.name}`);
  return matches[0];
}

export function verifyFeed(xml) {
  const rss = parseXml(xml);
  assert.equal(rss.name, 'rss');
  assert.equal(rss.attributes.version, '2.0');
  assert.equal(rss.attributes['xmlns:atom'], 'http://www.w3.org/2005/Atom');
  const channel = only(rss, 'channel');
  assert.equal(only(channel, 'title').text, 'Random Thoughtz');
  assert.equal(only(channel, 'link').text, 'https://gaurabb.com/random-thoughtz/');
  assert(only(channel, 'description').text);
  assert.deepEqual(only(channel, 'atom:link').attributes, {
    href: 'https://gaurabb.com/feed/', rel: 'self', type: 'application/rss+xml',
  });
  const expected = [...sourcePosts, ...newPosts].filter(p => p.type === 'post' && p.status === 'publish')
    .sort((a, b) => Date.parse(b.date_gmt + 'Z') - Date.parse(a.date_gmt + 'Z') || b.id - a.id)
    .slice(0, legacy.itemLimit);
  const items = children(channel, 'item');
  assert.equal(items.length, expected.length);
  const seen = new Set();
  items.forEach((item, index) => {
    const post = expected[index];
    assert.equal(only(item, 'link').text, post.link, `Feed link/order for ${post.id}`);
    assert.equal(only(item, 'pubDate').text, new Date(post.date_gmt + 'Z').toUTCString(), `Publication timestamp for ${post.id}`);
    const guid = only(item, 'guid');
    const original = legacy.posts.find(p => p.id === post.id);
    // Current source evidence is the explicit REST GUID, not a generated slug.
    // All recovered values are entity-free URL strings in this snapshot.
    assert.equal(guid.text, original?.guid.rendered || post.link, `Legacy GUID for ${post.id}`);
    assert.equal(guid.attributes.isPermaLink, original ? 'false' : 'true');
    assert(!seen.has(guid.text), `Duplicate GUID for ${post.id}`);
    seen.add(guid.text);
    assert.equal(only(item, 'description').text, posts.find(article => article.id === post.id).html, `Current full feed body for ${post.id}`);
    assert(only(item, 'title').text);
  });
  return items.length;
}
