import { mkdir, writeFile } from 'node:fs/promises';
import { posts } from '../src/data/posts.mjs';
import { htmlToMarkdown } from './html-to-markdown.mjs';

const directory = new URL('../posts/', import.meta.url);
await mkdir(directory, { recursive: true });
let created = 0;
let preserved = 0;
const failures = [];
for (const post of posts) {
  if (post.contentFile) { preserved++; continue; }
  try {
    const markdown = htmlToMarkdown(post.html);
    await writeFile(new URL(`${post.id}-${post.slug}.md`, directory), markdown, { flag: 'wx' });
    created++;
  } catch (error) {
    failures.push({ id: post.id, path: post.path, error: error.message.split('\n')[0] });
  }
}
console.log(JSON.stringify({ created, preserved, failures }, null, 2));
if (failures.length) process.exitCode = 1;
