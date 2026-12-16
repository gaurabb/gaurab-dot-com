import { readFile, rm, mkdir, writeFile } from 'node:fs/promises';
const feed = await readFile(new URL('../dist/feed', import.meta.url), 'utf8');
await rm(new URL('../dist/feed', import.meta.url));
await mkdir(new URL('../dist/feed/', import.meta.url), { recursive: true });
await writeFile(new URL('../dist/feed/index.html', import.meta.url), feed);
