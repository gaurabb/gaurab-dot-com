import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import domino from '@mixmark-io/domino';
import { posts } from '../src/data/posts.mjs';
import { topics, postTopics, topicFor, topicPath, validateTopics } from '../src/data/topics.mjs';
const document = route => domino.createDocument(readFileSync(`dist${route}index.html`, 'utf8'));
const links = doc => Array.from(doc.querySelectorAll('a.archive-item'), a => a.getAttribute('href'));

test('every published ID has exactly one valid editorial topic; missing assignments are explicit', () => {
  validateTopics(posts);
  assert.equal(Object.keys(postTopics).length, posts.length);
  assert.throws(() => validateTopics([...posts, { id: -1 }]), /Assign a primary topic/);
  const grouped = topics.flatMap(topic => posts.filter(post => topicFor(post).id === topic.id));
  assert.equal(grouped.length, posts.length);
  assert.equal(new Set(grouped.map(post => post.id)).size, posts.length);
});

test('All and every topic page contain the complete expected chronological list, dates and labels', () => {
  for (const selected of [undefined, ...topics]) {
    const route = selected ? topicPath(selected.id) : '/random-thoughtz/';
    const doc = document(route);
    const expected = selected ? posts.filter(post => topicFor(post).id === selected.id) : posts;
    assert.deepEqual(links(doc), expected.map(post => post.path));
    const rows = Array.from(doc.querySelectorAll('a.archive-item'));
    rows.forEach((row, i) => {
      assert.equal(row.querySelector('time').getAttribute('datetime'), expected[i].date);
      assert.equal(row.querySelector('.archive-topic').textContent, topicFor(expected[i]).label);
    });
    const active = doc.querySelectorAll('.topic-filters a[aria-current="page"]');
    assert.equal(active.length, 1);
    assert.equal(active[0].getAttribute('href'), route);
    assert.equal(doc.querySelectorAll('.topic-filters a').length, topics.length + 1);
    assert.equal(doc.querySelectorAll('details .archive-item').length, 0);
    assert.equal(doc.querySelector('details').hasAttribute('open'), Boolean(selected?.more));
    assert.equal(doc.querySelector('link[rel="canonical"]').getAttribute('href'), 'https://gaurabb.com' + route);
  }
});

test('reader-intent examples belong to their requested topics', () => {
  const examples = {
    'security-leadership': [1000003, 855],
    'ai-security': [1000001, 911, 1000002, 889],
    'security-engineering': [323, 876, 178, 591, 295],
    'field-notes': [752, 799, 175, 208],
    'developer-notebook': [766, 548, 195],
    'career-learning': [699, 639, 206, 871],
  };
  for (const [topic, ids] of Object.entries(examples)) {
    const hrefs = links(document(topicPath(topic)));
    for (const id of ids) {
      const post = posts.find(post => post.id === id);
      assert.equal(topicFor(post).id, topic);
      assert(hrefs.includes(post.path));
    }
  }
});

test('homepage automatically lists the four newest published articles', () => {
  const doc = document('/');
  assert.equal(doc.querySelector('.writing-start').textContent, 'Latest posts');
  assert.deepEqual(Array.from(doc.querySelectorAll('a.article-strip'), a => a.getAttribute('href')), posts.slice(0, 4).map(post => post.path));
  assert(doc.querySelector('.writing-feature a[href="/random-thoughtz/"]'));
});
