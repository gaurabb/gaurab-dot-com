import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync, statSync } from 'node:fs';
import domino from '@mixmark-io/domino';
import { posts } from '../src/data/posts.mjs';
import { articleDescription, socialImageUrl, DEFAULT_SOCIAL_IMAGE } from '../src/data/social.mjs';

test('homepage and every published article have one complete social preview', () => {
  for (const route of ['/', ...posts.map(post => post.path)]) {
    const doc = domino.createDocument(readFileSync(`dist${route}index.html`, 'utf8'));
    const values = {};
    for (const property of ['title', 'description', 'url', 'image']) {
      const nodes = doc.head.querySelectorAll(`meta[property="og:${property}"]`);
      assert.equal(nodes.length, 1, `${route}: exactly one og:${property}`);
      values[property] = nodes[0].getAttribute('content');
      assert(values[property]);
    }
    assert(values.description.length >= 100, `${route}: meaningful description`);
    assert.equal(values.url, doc.head.querySelector('link[rel="canonical"]').getAttribute('href'));
    assert.equal(values.image, DEFAULT_SOCIAL_IMAGE);
    assert.equal(doc.head.querySelector('meta[name="robots"]').getAttribute('content'), 'noindex, nofollow');
    const image = readFileSync(`dist${new URL(values.image).pathname}`);
    assert.equal(image.subarray(1, 4).toString(), 'PNG');
    assert.equal(image.readUInt32BE(16), 1200);
    assert.equal(image.readUInt32BE(20), 627);
    assert(statSync(`dist${new URL(values.image).pathname}`).size < 5_000_000);
  }
});

test('social descriptions prefer summaries, then excerpts; images support HTTPS overrides', () => {
  const summary = 'A practical discussion of protecting machine learning systems, training infrastructure, model weights and the people who operate them.';
  assert.equal(articleDescription({summary: `<p>${summary}</p>`, html: 'Other body'}), summary);
  assert.equal(articleDescription({summary: 'Too short', excerpt: summary, html: 'Other body'}), summary);
  assert.equal(articleDescription({summary: 'Too short', html: summary}), summary);
  assert.equal(socialImageUrl('/brand/custom.png'), 'https://gaurabb.com/brand/custom.png');
  assert.equal(socialImageUrl('https://images.example.com/article.jpg'), 'https://images.example.com/article.jpg');
  assert.throws(() => socialImageUrl('http://gaurabb.com/card.png'), /public HTTPS/);
  assert.throws(() => socialImageUrl('https://example.workers.dev/card.png'), /preview host/);
});
