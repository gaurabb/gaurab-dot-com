import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { spawn } from 'node:child_process';
import { mkdtemp, readFile } from 'node:fs/promises';
import { rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { verifyFeed, parseXml, children, only } from '../scripts/verify-rss.mjs';
import { posts } from '../src/data/posts.mjs';
import { guidFor, feedPosts } from '../src/data/feed.mjs';
import { publicPaths, PRODUCTION_ORIGIN } from '../src/data/public-routes.mjs';

let worker;
let preview;
let previewUrl;
let temp;
before(async () => {
  temp = await mkdtemp(path.join(tmpdir(), 'gaurabb-feed-test-'));
  // Wrangler can flush teardown logs after stop() resolves. Clean up only once
  // the process has drained those writes, rather than deleting its active log.
  process.once('exit', () => rmSync(temp, { recursive: true, force: true }));
  process.env.WRANGLER_SEND_METRICS = 'false';
  process.env.WRANGLER_LOG_PATH = path.join(temp, 'wrangler.log');
  const { unstable_dev } = await import('wrangler');
  worker = await unstable_dev('worker.mjs', {
    config: 'wrangler.jsonc', local: true, port: 0, persist: false,
    logLevel: 'error', experimental: { disableExperimentalWarning: true, disableDevRegistry: true, enableContainers: false },
  });
  preview = spawn(process.execPath, ['scripts/serve.mjs'], {
    env: { ...process.env, PORT: '0' }, stdio: ['ignore', 'pipe', 'pipe'],
  });
  previewUrl = await new Promise((resolve, reject) => {
    let output = '';
    const timer = setTimeout(() => reject(new Error('Preview did not start: ' + output)), 10000);
    preview.stdout.on('data', data => {
      output += data;
      const match = output.match(/Preview at (http:\/\/127\.0\.0\.1:\d+\/)/);
      if (match) { clearTimeout(timer); resolve(match[1]); }
    });
    preview.stderr.on('data', data => { output += data; });
    preview.once('error', error => { clearTimeout(timer); reject(error); });
    preview.once('exit', code => { clearTimeout(timer); reject(new Error(`Preview exited ${code}: ${output}`)); });
  });
}, { timeout: 60000 });

after(async () => {
  preview?.kill();
  await worker?.stop();
});

test('served Node preview /feed/ is RSS XML with ten ordered legacy GUID items', async () => {
  const response = await fetch(new URL('feed/', previewUrl));
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('content-type'), 'application/rss+xml; charset=utf-8');
  assert.equal(verifyFeed(await response.text()), 10);
  const head = await fetch(new URL('feed/', previewUrl), { method: 'HEAD' });
  assert.equal(head.headers.get('content-type'), 'application/rss+xml; charset=utf-8');
  assert.equal(await head.text(), '');
  const sitemap = await fetch(new URL('sitemap.xml', previewUrl));
  assert.equal(sitemap.headers.get('content-type'), 'application/xml; charset=utf-8');
  assert.equal(parseXml(await sitemap.text()).name, 'urlset');
});

test('RSS verifier rejects duplicate GUIDs and changed historical identifiers', async () => {
  const xml = await readFile('dist/feed/index.html', 'utf8');
  const firstGuid = xml.match(/<guid\b[^>]*>[\s\S]*?<\/guid>/)[0];
  assert.throws(() => verifyFeed(xml.replace(firstGuid, firstGuid + firstGuid)), /exactly one guid/);
  assert.throws(() => verifyFeed(xml.replace(firstGuid, '<guid isPermaLink="true">https://example.com/changed/</guid>')), /Legacy GUID/);
  assert.equal(guidFor(feedPosts.find(post => post.id === 911)).isPermaLink, false);
  const unknown = { id: -1, source: 'https://gaurabb.com/2026/12/17/new-post/' };
  assert.deepEqual(guidFor(unknown), { value: unknown.source, isPermaLink: true, source: 'canonical-fallback' });
});

test('Cloudflare local runtime serves public RSS at the same URL and with the right headers', async () => {
  for (const host of ['gaurabb.com', 'gaurabb-staging.secuardenai.workers.dev']) {
    const response = await worker.fetch(`https://${host}/feed/`);
    assert.equal(response.status, 200);
    assert.equal(response.headers.get('content-type'), 'application/rss+xml; charset=utf-8');
    assert.equal(verifyFeed(await response.text()), 10);
    const head = await worker.fetch(`https://${host}/feed/`, { method: 'HEAD' });
    assert.equal(head.status, 200);
    assert.equal(head.headers.get('content-type'), 'application/rss+xml; charset=utf-8');
    assert.equal(await head.text(), '');
  }
});

test('all public HTML pages have production canonicals and no production noindex', async () => {
  for (const route of publicPaths) {
    const response = await worker.fetch(PRODUCTION_ORIGIN + route);
    assert.equal(response.status, 200, route);
    assert.equal(response.headers.get('x-robots-tag'), null, route);
    const html = await response.text();
    const robotTags = html.match(/<meta\b[^>]*name="(?:robots|googlebot)"[^>]*>/gi) || [];
    assert(!robotTags.some(tag => /noindex|nofollow/i.test(tag)), route);
    const canonicals = [...html.matchAll(/<link\b[^>]*rel="canonical"[^>]*href="([^"]+)"/g)];
    assert.equal(canonicals.length, 1, route);
    assert.equal(canonicals[0][1], PRODUCTION_ORIGIN + route);
  }
});

test('staging, version previews and local previews retain noindex', async () => {
  for (const host of ['gaurabb-staging.secuardenai.workers.dev', 'abc123-gaurabb-staging.secuardenai.workers.dev', 'preview.example.com']) {
    for (const route of ['/', '/random-thoughtz/', feedPosts[0].path]) {
      const response = await worker.fetch(`https://${host}${route}`);
      assert.equal(response.status, 200);
      assert.match(response.headers.get('x-robots-tag'), /noindex/);
      assert.match(await response.text(), /name="robots" content="noindex, nofollow"/);
    }
  }
  const local = await fetch(previewUrl);
  assert.match(local.headers.get('x-robots-tag'), /noindex/);
  assert.match(await local.text(), /name="robots" content="noindex, nofollow"/);
});

test('production robots allows crawling, preview robots blocks it, sitemap covers archive without RSS', async () => {
  const robots = await worker.fetch(PRODUCTION_ORIGIN + '/robots.txt');
  const rules = await robots.text();
  assert.equal(robots.status, 200);
  assert.match(rules, /User-agent: \*\nAllow: \//);
  assert(!rules.includes('Disallow: /'));
  assert(rules.includes('Sitemap: https://gaurabb.com/sitemap.xml'));
  const staging = await worker.fetch('https://gaurabb-staging.secuardenai.workers.dev/robots.txt');
  assert.match(await staging.text(), /Disallow: \//);
  const response = await worker.fetch(PRODUCTION_ORIGIN + '/sitemap.xml');
  assert.equal(response.status, 200);
  const sitemap = parseXml(await response.text());
  const urls = children(sitemap, 'url').map(node => only(node, 'loc').text);
  assert.deepEqual(urls, publicPaths.map(route => PRODUCTION_ORIGIN + route));
  assert(!urls.includes(PRODUCTION_ORIGIN + '/feed/'));
  const archive = await worker.fetch(PRODUCTION_ORIGIN + '/random-thoughtz/');
  const html = await archive.text();
  assert.equal((html.match(/class="archive-item"/g) || []).length, posts.length);
  assert(!html.includes('RSS preview') && !html.includes('two sample articles'));
});

test('unknown production paths remain 404 and noindex; dated routes preserve trailing slash', async () => {
  const missing = await worker.fetch(PRODUCTION_ORIGIN + '/does-not-exist/', { redirect: 'manual' });
  assert.equal(missing.status, 404);
  assert.match(missing.headers.get('x-robots-tag'), /noindex/);
  const redirect = await worker.fetch(PRODUCTION_ORIGIN + feedPosts[0].path.slice(0, -1), { redirect: 'manual' });
  assert([301, 307, 308].includes(redirect.status));
  assert.equal(new URL(redirect.headers.get('location'), PRODUCTION_ORIGIN).pathname, feedPosts[0].path);
});

test('conditional requests cannot reuse old noindex HTML on production', async () => {
  const staging = await worker.fetch('https://gaurabb-staging.secuardenai.workers.dev/');
  const etag = staging.headers.get('etag');
  await staging.text();
  const production = await worker.fetch(PRODUCTION_ORIGIN + '/', {
    headers: { 'If-None-Match': etag || '*', 'If-Modified-Since': 'Wed, 01 Jan 2030 00:00:00 GMT' },
  });
  assert.equal(production.status, 200);
  assert.equal(production.headers.get('x-robots-tag'), null);
  assert(!(await production.text()).includes('name="robots" content="noindex'));
});
