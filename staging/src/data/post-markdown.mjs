import { marked } from 'marked';

export function compilePostFiles(files, knownPostIds) {
  const bodies = new Map();
  for (const [filename, markdown] of Object.entries(files)) {
    const match = filename.split('/').at(-1).match(/^(\d+)-[^/]+\.md$/);
    if (!match) throw new Error(`Post filename must start with its WordPress ID: ${filename}`);
    const id = Number(match[1]);
    if (!knownPostIds.has(id)) throw new Error(`Unknown published post ID ${id} in ${filename}`);
    if (bodies.has(id)) throw new Error(`More than one Markdown file for post ${id}`);
    if (!markdown.trim()) throw new Error(`Empty post file: ${filename}`);
    bodies.set(id, { html: marked.parse(markdown, { async: false }), contentFile: filename });
  }
  return bodies;
}
