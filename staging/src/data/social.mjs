import domino from '@mixmark-io/domino';

export const DEFAULT_SOCIAL_IMAGE = 'https://gaurabb.com/brand/social-card.png';

export function socialText(html = '') {
  const doc = domino.createDocument(html);
  for (const node of doc.querySelectorAll('script, style, .more-link')) node.remove();
  for (const node of doc.querySelectorAll('p, div, li, h1, h2, h3, br')) node.appendChild(doc.createTextNode(' '));
  return doc.body.textContent.replace(/https?:\/\/\S+/g, '').replace(/\s+/g, ' ').trim();
}

function excerpt(text) {
  if (text.length <= 300) return text;
  const start = text.slice(0, 300);
  const sentence = [...start.matchAll(/[.!?](?=\s|$)/g)].at(-1)?.index;
  if (sentence >= 100) return start.slice(0, sentence + 1);
  return start.slice(0, start.lastIndexOf(' ')).replace(/[,:;]$/, '') + '…';
}

// These legacy entries contain only media, so no body excerpt is available.
const mediaDescriptions = {
  323: 'A visual reference from Random Thoughtz mapping STRIDE threat-modeling categories to CIA3A security properties, presented as a series of diagrams.',
  309: 'An archived Random Thoughtz post sharing a video about Terminal Services in Windows Server 2008, from Gaurab Bhattacharjee’s technology writing.',
  303: 'An archived Random Thoughtz recommendation for a talk on Internet Protocol Security (IPSec), with the video embedded for viewing in the article.',
};

export function articleDescription(post) {
  for (const value of [post.summary, post.excerpt, post.html]) {
    const text = socialText(value);
    if (text.length >= 100) return excerpt(text);
  }
  return mediaDescriptions[post.id] || socialText(post.html) || socialText(post.title);
}

export function socialImageUrl(image) {
  const url = new URL(image || DEFAULT_SOCIAL_IMAGE, 'https://gaurabb.com');
  if (url.protocol !== 'https:' || url.hostname === 'localhost' || url.hostname.endsWith('.workers.dev') || url.hostname.endsWith('.pages.dev')) {
    throw new Error('Social images must use a public HTTPS URL, never a preview host');
  }
  return url.href;
}
