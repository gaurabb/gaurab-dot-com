import { readFile, stat, readdir } from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
const root = path.resolve('dist');
const samples = JSON.parse(await readFile('src/data/samples.json','utf8'));
const pages = JSON.parse(await readFile('src/data/pages.json','utf8'));
const expected = ['/', '/random-thoughtz/', '/feed/', ...samples.map(p=>p.path), ...pages.map(p=>new URL(p.link).pathname)];
async function existsRoute(route) {
  const file = path.extname(route) ? path.join(root, route) : path.join(root, route, 'index.html');
  try { return (await stat(file)).isFile(); } catch { return false; }
}
for (const route of expected) assert(await existsRoute(route), 'Missing route ' + route);
const feed = await readFile('dist/feed/index.html','utf8');
assert(feed.includes('<rss version="2.0"'), 'Missing RSS root');
assert.equal((feed.match(/<item>/g)||[]).length, samples.length);
for (const sample of samples) assert(feed.includes(sample.source), 'Missing feed item ' + sample.source);
let checked = 0;
async function walk(dir) {
  for (const item of await readdir(dir, {withFileTypes:true})) {
    const full = path.join(dir,item.name);
    if (item.isDirectory()) await walk(full);
    else if (item.name.endsWith('.html') && full !== path.join(root,'feed/index.html')) {
      const html = await readFile(full,'utf8');
      for (const match of html.matchAll(/\bhref="([^"]+)"/g)) {
        const href = match[1].replace(/&amp;/g,'&');
        if (!href.startsWith('/')) continue;
        const target = href.split(/[?#]/)[0];
        if (!target) continue;
        assert(await existsRoute(target), 'Broken local link ' + target + ' in ' + full);
        checked++;
      }
    }
  }
}
await walk(root);
console.log('Verified ' + expected.length + ' routes, ' + checked + ' local links and ' + samples.length + ' RSS items.');
