import inventory from './inventory.json' with { type: 'json' };

export const PRODUCTION_ORIGIN = 'https://gaurabb.com';
// This inventory contains only the 86 published articles and three legacy pages.
export const publicPaths = ['/', '/random-thoughtz/', ...inventory.map(entry => entry.path)];
