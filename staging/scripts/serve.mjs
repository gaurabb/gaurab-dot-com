import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(fileURLToPath(new URL('../dist/', import.meta.url)));
const types = { '.ico':'image/x-icon', '.html':'text/html; charset=utf-8', '.css':'text/css; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.svg':'image/svg+xml', '.jpg':'image/jpeg', '.jpeg':'image/jpeg', '.png':'image/png', '.xml':'application/xml; charset=utf-8', '.txt':'text/plain; charset=utf-8' };
const port = Number(process.env.PORT || 4321);
const server = http.createServer(async (req,res) => {
  try {
    const url = new URL(req.url, 'http://localhost');
    const pathname = decodeURIComponent(url.pathname);
    let file = path.resolve(root, '.' + pathname);
    if (file !== root && !file.startsWith(root + path.sep)) throw Error('Invalid path');
    if ((await stat(file)).isDirectory()) {
      if (!pathname.endsWith('/')) { res.writeHead(301, {Location: pathname + '/' + url.search}); res.end(); return; }
      file = path.join(file, 'index.html');
    }
    const data = await readFile(file);
    const type = pathname === '/feed/' || pathname === '/feed/index.html' ? 'application/rss+xml; charset=utf-8' : types[path.extname(file)] || 'application/octet-stream';
    res.writeHead(200, {'Content-Type': type, 'X-Robots-Tag':'noindex, nofollow'});
    res.end(req.method === 'HEAD' ? undefined : data);
  } catch { res.writeHead(404); res.end('Not found'); }
});
server.listen(port, '127.0.0.1', () => console.log('Preview at http://127.0.0.1:' + server.address().port + '/'));
