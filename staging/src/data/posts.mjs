import wordpressPosts from './wordpress-posts.json' with { type: 'json' };
import newPosts from './new-posts.json' with { type: 'json' };
import samples from './samples.json' with { type: 'json' };
import { readFileSync, readdirSync } from 'node:fs';
import { compilePostFiles } from './post-markdown.mjs';

const published = [...wordpressPosts, ...newPosts].filter(post => post.status === 'publish' && post.type === 'post');
// Vite's raw imports track Markdown edits for Astro's dev-server reloads.
// The filesystem branch lets the existing Node verification scripts use exactly
// the same collection without requiring an Astro/Vite runtime.
const files = import.meta.env
  ? import.meta.glob('../../posts/[0-9]*.md', { eager: true, query: '?raw', import: 'default' })
  : Object.fromEntries(readdirSync(new URL('../../posts/', import.meta.url))
    .filter(name => /^\d.*\.md$/.test(name))
    .map(name => [name, readFileSync(new URL('../../posts/' + name, import.meta.url), 'utf8')]));
const editedBodies = compilePostFiles(files, new Set(published.map(post => post.id)));

// Legacy metadata stays in the migration snapshot; new-posts.json holds authored
// posts. Both use Markdown bodies for article routes and the RSS feed.
const sampleById = new Map(samples.map(post => [post.id, post]));
export const posts = published.map(post => ({
  id: post.id,
  title: post.title,
  author: typeof post.author === 'string' ? post.author : undefined,
  sourceUrl: post.source_url,
  publisher: post.publisher,
  summary: post.summary,
  excerpt: post.excerpt,
  socialImage: post.socialImage,
  date: post.date,
  dateGmt: post.date_gmt,
  path: new URL(post.link).pathname,
  source: post.link,
  html: post.content,
  featuredMedia: post.featured_media,
  slug: post.slug,
  modified: post.modified,
  categories: post.categories,
  tags: post.tags,
  ...sampleById.get(post.id),
  ...editedBodies.get(post.id),
})).sort((a, b) => b.date.localeCompare(a.date));

if (new Set(posts.map(post => post.id)).size !== posts.length ||
    new Set(posts.map(post => post.path)).size !== posts.length) {
  throw new Error('Duplicate article IDs or routes in the published collection');
}
for (const sample of samples) {
  if (!posts.some(post => post.id === sample.id)) {
    throw new Error(`Missing source record for sample ${sample.id}`);
  }
}
