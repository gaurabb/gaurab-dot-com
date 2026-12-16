import samples from '../../data/samples.json';

const escapeXml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export function GET() {
  const items = samples.map(p => `<item><title>${escapeXml(p.title.replace(/&nbsp;/g,' ').replace(/&#8211;/g,'–'))}</title><link>${escapeXml(p.source)}</link><guid isPermaLink="true">${escapeXml(p.source)}</guid><pubDate>${new Date(p.dateGmt + 'Z').toUTCString()}</pubDate><description><![CDATA[${p.html.replace(/]]>/g,']]]]><![CDATA[>')}]]></description></item>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>Random Thoughtz</title><link>https://gaurabb.com/random-thoughtz/</link><description>Writing by Gaurab Bhattacharjee</description><atom:link href="https://gaurabb.com/feed/" rel="self" type="application/rss+xml"/>${items}</channel></rss>`, {headers: {'Content-Type':'application/rss+xml; charset=utf-8'}});
}
