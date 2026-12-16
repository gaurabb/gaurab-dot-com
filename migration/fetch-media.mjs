import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const base = path.dirname(fileURLToPath(import.meta.url));
const assets = path.resolve(base, '../staging/public/media');
const mapFile = path.resolve(base, '../staging/src/data/media-map.json');
const records = JSON.parse(await readFile(path.join(base,'inventory/media.json'),'utf8'));
const existing = JSON.parse(await readFile(mapFile,'utf8'));
const all = process.argv.includes('--all');
const selected = records.filter(r => r.source_url && (all || r.id === 917));
const extensions = {'image/jpeg':'jpg','image/png':'png','image/gif':'gif','application/pdf':'pdf','image/webp':'webp'};
await mkdir(assets,{recursive:true});
let failed = 0;
for (const record of selected) {
  try {
    const url = new URL(record.source_url);
    if (url.protocol !== 'https:' || !url.pathname.includes('/wp-content/uploads/')) throw Error('Unexpected source');
    const response = await fetch(url,{signal:AbortSignal.timeout(15000)});
    if (!response.ok) throw Error('HTTP ' + response.status);
    const type = (response.headers.get('content-type') || '').split(';')[0].trim();
    if (!extensions[type] || (record.mime_type && record.mime_type !== type)) throw Error('Unexpected content type ' + type);
    const bytes = Buffer.from(await response.arrayBuffer());
    if (!bytes.length) throw Error('Empty file');
    const name = record.id + '.' + extensions[type];
    await writeFile(path.join(assets,name),bytes);
    existing[record.source_url] = {path:'/media/' + name, sha256:createHash('sha256').update(bytes).digest('hex'), bytes:bytes.length, type};
    console.log('Saved',record.id,name);
  } catch (error) {
    failed++;
    console.error('Failed',record.id,error.message);
  }
}
await writeFile(mapFile,JSON.stringify(existing,null,2) + '\n');
if (failed) process.exitCode = 1;
