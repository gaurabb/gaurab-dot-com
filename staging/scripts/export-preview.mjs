import { readFile, writeFile, mkdir, readdir, rm, cp } from 'node:fs/promises';
import path from 'node:path';
const dist = path.resolve('dist');
const out = path.resolve('../preview');
await rm(out,{recursive:true,force:true});
await mkdir(out,{recursive:true});
async function walk(dir) {
  for (const entry of await readdir(dir,{withFileTypes:true})) {
    const file = path.join(dir,entry.name);
    const relative = path.relative(dist,file);
    if (entry.isDirectory()) { await walk(file); continue; }
    if (entry.name !== 'index.html') continue;
    const dest = path.join(out,relative);
    await mkdir(path.dirname(dest),{recursive:true});
    if (relative === path.join('feed','index.html')) {
      await writeFile(path.join(path.dirname(dest),'index.xml'),await readFile(file));
      continue;
    }
    let html = await readFile(file,'utf8');
    const cssLinks = [...html.matchAll(/<link rel="stylesheet" href="(\/[^"]+)"[^>]*>/g)];
    for (const match of cssLinks) {
      const css = await readFile(path.join(dist,match[1]),'utf8');
      html = html.replace(match[0],'<style>' + css + '</style>');
    }
    html = html.replace(/\b(href|src)="(\/[^"]*)"/g, (full,attr,url) => {
      const [pathname,fragment] = url.split('#');
      let target = pathname.replace(/^\//,'');
      if (pathname === '/feed/') target = 'feed/index.xml';
      else if (pathname.endsWith('/')) target += 'index.html';
      const rel = path.relative(path.dirname(relative),target).split(path.sep).join('/');
      return attr + '="' + (rel || 'index.html') + (fragment ? '#' + fragment : '') + '"';
    });
    await writeFile(dest,html);
  }
}
await walk(dist);
try { await cp(path.join(dist,'media'),path.join(out,'media'),{recursive:true}); } catch {}
await cp(path.join(dist,'brand'),path.join(out,'brand'),{recursive:true});
await cp(path.join(dist,'favicon.ico'),path.join(out,'favicon.ico'));
console.log('Portable preview: ' + path.join(out,'index.html'));
