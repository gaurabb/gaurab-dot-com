import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { posts } from '../src/data/posts.mjs';
import { htmlToMarkdown } from './html-to-markdown.mjs';

const id = Number(process.argv[2]);
const post = posts.find(entry => entry.id === id);
if (!post) throw new Error('Supply an existing published post ID: npm run edit-post -- 699');
if (post.contentFile) throw new Error(`Already editable in posts/${post.contentFile.split('/').at(-1)}`);
const directory = new URL('../posts/', import.meta.url);
const file = new URL(`${post.id}-${post.slug}.md`, directory);
await mkdir(directory, { recursive: true });
await writeFile(file, htmlToMarkdown(post.html), { flag: 'wx' });
console.log(`Edit ${fileURLToPath(file)}\nLocal route: ${post.path}`);
