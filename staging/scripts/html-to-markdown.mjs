import assert from 'node:assert/strict';
import TurndownService from 'turndown';
import domino from '@mixmark-io/domino';
import { marked } from 'marked';

function document(html) {
  const doc = domino.createDocument();
  doc.body.innerHTML = html;
  return doc;
}

export function contentSignature(html) {
  const doc = document(html);
  const nodes = selector => Array.from(doc.querySelectorAll(selector));
  const attributes = node => Object.fromEntries(Array.from(node.attributes)
    .map(attribute => [attribute.name, attribute.value]).sort(([a], [b]) => a.localeCompare(b)));
  return {
    // Layout whitespace may change when HTML paragraphs become Markdown.
    text: doc.body.textContent.replace(/\s+/g, ''),
    links: nodes('a').map(node => attributes(node)),
    media: nodes('img, iframe, video, audio, source, object, embed').map(node => ({ tag: node.tagName, attrs: attributes(node) })),
    preformatted: nodes('pre').map(node => node.textContent),
    inlineCode: nodes('code').map(node => node.textContent),
    tables: nodes('table').map(node => node.outerHTML),
    anchors: nodes('[id], [name]').map(node => [node.getAttribute('id'), node.getAttribute('name')]),
  };
}

export function htmlToMarkdown(html) {
  const converter = new TurndownService({
    headingStyle: 'atx', bulletListMarker: '-', codeBlockStyle: 'fenced', emDelimiter: '*',
    blankReplacement(content, node) {
      if (node.nodeType === 1 && (node.hasAttribute('id') || node.hasAttribute('name'))) return node.outerHTML;
      return node.isBlock ? '\n\n' : '';
    },
  });
  const escape = converter.escape.bind(converter);
  converter.escape = text => escape(text).replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/^(\s*\d+)\)/gm, '$1\\)');
  const doc = document(html);
  const preserved = [];
  for (const node of Array.from(doc.body.querySelectorAll('*'))) {
    if (!doc.body.contains(node)) continue;
    const complex = ['IMG', 'IFRAME', 'TABLE', 'PRE', 'VIDEO', 'AUDIO', 'SOURCE', 'OBJECT', 'EMBED', 'SUP', 'SUB', 'U', 'A', 'CODE'].includes(node.nodeName)
      || node.hasAttribute('id') || node.hasAttribute('name')
      || (['P', 'DIV', 'SPAN', 'FONT'].includes(node.nodeName) && /monospace|consolas|courier/i.test(node.outerHTML));
    if (!complex) continue;
    const token = `PRESERVEDHTMLTOKEN${preserved.length}END`;
    // HTML parsers discard the first newline directly inside a pre element.
    const raw = node.outerHTML.replace(/(<pre[^>]*>)(\n)/gi, '$1\n$2');
    preserved.push([token, raw]);
    const block = ['TABLE', 'PRE', 'DIV', 'P', 'IFRAME'].includes(node.nodeName);
    const replacement = block ? doc.createElement('div') : doc.createElement('span');
    replacement.textContent = token;
    node.parentNode.replaceChild(replacement, node);
  }
  let markdown = converter.turndown(doc.body.innerHTML).trim() + '\n';
  for (const [token, raw] of preserved) markdown = markdown.replace(token, () => raw);
  const rendered = marked.parse(markdown, { async: false });
  assert.deepEqual(contentSignature(rendered), contentSignature(html), 'Markdown conversion must preserve text, links, media, code and tables');
  return markdown;
}
