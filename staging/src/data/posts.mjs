import wordpressPosts from './wordpress-posts.json' with { type: 'json' };
import samples from './samples.json' with { type: 'json' };

// Keep the original samples authoritative; archive and RSS share this collection.
// The source snapshot supplies their taxonomy metadata and all other articles.
const sampleById = new Map(samples.map(post => [post.id, post]));
export const posts = wordpressPosts.filter(post => post.status === 'publish' && post.type === 'post').map(post => ({
  id: post.id,
  title: post.title,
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
})).sort((a, b) => b.date.localeCompare(a.date));

if (new Set(posts.map(post => post.id)).size !== posts.length ||
    new Set(posts.map(post => post.path)).size !== posts.length) {
  throw new Error('Duplicate article IDs or routes in the WordPress snapshot');
}
for (const sample of samples) {
  if (!posts.some(post => post.id === sample.id)) {
    throw new Error(`Missing source record for sample ${sample.id}`);
  }
}
