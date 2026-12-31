/** @typedef {'security-leadership'|'ai-security'|'security-engineering'|'field-notes'|'developer-notebook'|'career-learning'} TopicId */
/** @type {{id: TopicId, label: string, more?: boolean}[]} */
export const topics = [
  { id: 'security-leadership', label: 'Security Leadership' },
  { id: 'ai-security', label: 'AI & Security' },
  { id: 'security-engineering', label: 'Security Engineering' },
  { id: 'field-notes', label: 'Field Notes' },
  { id: 'developer-notebook', label: 'Developer Notebook', more: true },
  { id: 'career-learning', label: 'Career & Learning', more: true },
];
export const topicPath = id => `/random-thoughtz/topic/${id}/`;
export const topicPaths = topics.map(topic => topicPath(topic.id));

// Editorial reading intent, independent of legacy WordPress categories/tags.
// Every published ID needs exactly one primary topic. Secondary tags are optional.
/** @type {Record<number, {primary: TopicId, secondaryTags?: string[]}>} */
export const postTopics = {
  1000005: { primary: 'ai-security' },
  1000004: { primary: 'security-leadership' },
  1000003: { primary: 'security-leadership' },
  1000001: { primary: 'ai-security' },
  911: { primary: 'ai-security' },
  1000002: { primary: 'ai-security' },
  889: { primary: 'ai-security' },
  876: { primary: 'security-engineering' },
  871: { primary: 'career-learning' },
  862: { primary: 'field-notes' },
  855: { primary: 'security-leadership' },
  799: { primary: 'field-notes' },
  766: { primary: 'developer-notebook' },
  712: { primary: 'field-notes' },
  699: { primary: 'career-learning' },
  752: { primary: 'field-notes' },
  676: { primary: 'security-leadership' },
  648: { primary: 'field-notes' },
  639: { primary: 'career-learning' },
  694: { primary: 'field-notes' },
  596: { primary: 'career-learning' },
  607: { primary: 'security-engineering' },
  591: { primary: 'security-engineering' },
  580: { primary: 'field-notes' },
  548: { primary: 'developer-notebook' },
  495: { primary: 'security-engineering' },
  518: { primary: 'security-engineering' },
  482: { primary: 'field-notes' },
  474: { primary: 'developer-notebook' },
  460: { primary: 'field-notes' },
  446: { primary: 'field-notes' },
  470: { primary: 'field-notes' },
  433: { primary: 'security-leadership' },
  359: { primary: 'security-engineering' },
  243: { primary: 'security-leadership' },
  323: { primary: 'security-engineering' },
  295: { primary: 'security-engineering' },
  309: { primary: 'field-notes' },
  303: { primary: 'security-engineering' },
  442: { primary: 'field-notes' },
  301: { primary: 'field-notes' },
  241: { primary: 'field-notes' },
  170: { primary: 'security-engineering' },
  171: { primary: 'security-engineering' },
  172: { primary: 'security-engineering' },
  173: { primary: 'developer-notebook' },
  174: { primary: 'field-notes' },
  175: { primary: 'field-notes' },
  176: { primary: 'field-notes' },
  177: { primary: 'field-notes' },
  178: { primary: 'security-engineering' },
  179: { primary: 'security-engineering' },
  180: { primary: 'security-engineering' },
  181: { primary: 'security-engineering' },
  182: { primary: 'security-engineering' },
  183: { primary: 'field-notes' },
  184: { primary: 'security-engineering' },
  185: { primary: 'developer-notebook' },
  186: { primary: 'field-notes' },
  187: { primary: 'developer-notebook' },
  188: { primary: 'security-engineering' },
  189: { primary: 'field-notes' },
  190: { primary: 'developer-notebook' },
  191: { primary: 'developer-notebook' },
  192: { primary: 'developer-notebook' },
  193: { primary: 'field-notes' },
  194: { primary: 'developer-notebook' },
  195: { primary: 'developer-notebook' },
  196: { primary: 'developer-notebook' },
  197: { primary: 'developer-notebook' },
  198: { primary: 'developer-notebook' },
  199: { primary: 'developer-notebook' },
  200: { primary: 'developer-notebook' },
  201: { primary: 'field-notes' },
  202: { primary: 'field-notes' },
  203: { primary: 'field-notes' },
  204: { primary: 'field-notes' },
  205: { primary: 'field-notes' },
  206: { primary: 'career-learning' },
  207: { primary: 'field-notes' },
  208: { primary: 'field-notes' },
  209: { primary: 'field-notes' },
  26: { primary: 'field-notes' },
  210: { primary: 'security-engineering' },
  211: { primary: 'security-engineering' },
  212: { primary: 'field-notes' },
  213: { primary: 'field-notes' },
  214: { primary: 'security-engineering' },
  215: { primary: 'security-engineering' },
  216: { primary: 'developer-notebook' },
  217: { primary: 'field-notes' },
};

export function topicFor(post) {
  return topics.find(topic => topic.id === postTopics[post.id]?.primary);
}

export function validateTopics(posts) {
  const ids = new Set(posts.map(post => post.id));
  for (const post of posts) {
    if (!topicFor(post)) throw new Error(`Assign a primary topic to published post ${post.id} in topics.mjs`);
    const tags = postTopics[post.id].secondaryTags;
    if (tags && (!Array.isArray(tags) || tags.some(tag => typeof tag !== 'string' || !tag.trim()))) {
      throw new Error(`Invalid secondary tags for post ${post.id}`);
    }
  }
  for (const id of Object.keys(postTopics)) {
    if (!ids.has(Number(id))) throw new Error(`Topic mapping references unknown published post ${id}`);
  }
}
