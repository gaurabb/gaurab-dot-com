import { topicPaths } from './topics.mjs';
import inventory from './inventory.json' with { type: 'json' };

import newPosts from './new-posts.json' with { type: 'json' };

export const PRODUCTION_ORIGIN = 'https://gaurabb.com';
// Keep historical routes and include published articles authored after migration.
export const publicPaths = ['/', '/random-thoughtz/', ...topicPaths, ...inventory.map(entry => entry.path), ...newPosts.filter(post => post.status === 'publish' && post.type === 'post').map(post => new URL(post.link).pathname)];
