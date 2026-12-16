import { PRODUCTION_ORIGIN, publicPaths } from './src/data/public-routes.mjs';

const indexablePaths = new Set(publicPaths);

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    // One Worker serves both the public domain and workers.dev preview URLs.
    // Never infer production from NODE_ENV, the Worker name, or forwarded headers.
    const production = url.hostname === new URL(PRODUCTION_ORIGIN).hostname;
    if (url.pathname === '/robots.txt') {
      const body = production
        ? `User-agent: *\nAllow: /\nSitemap: ${PRODUCTION_ORIGIN}/sitemap.xml\n`
        : 'User-agent: *\nDisallow: /\n';
      return new Response(request.method === 'HEAD' ? null : body, {
        headers: { 'Content-Type': 'text/plain; charset=utf-8', 'X-Robots-Tag': 'noindex', 'X-Content-Type-Options': 'nosniff' },
      });
    }

    const publicPage = production && indexablePaths.has(url.pathname);
    let assetRequest = request;
    if (publicPage) {
      assetRequest = new Request(request);
      // Do not revalidate a previously cached, untransformed noindex document.
      assetRequest.headers.delete('If-None-Match');
      assetRequest.headers.delete('If-Modified-Since');
    }
    const asset = await env.ASSETS.fetch(assetRequest);
    const response = new Response(asset.body, asset);
    response.headers.set('X-Content-Type-Options', 'nosniff');
    response.headers.set('X-Robots-Tag', 'noindex, nofollow');
    if (url.pathname === '/feed/' || url.pathname === '/feed/index.html') {
      response.headers.set('Content-Type', 'application/rss+xml; charset=utf-8');
      response.headers.set('X-Robots-Tag', 'noindex');
    }

    if (publicPage && asset.ok) {
      response.headers.delete('X-Robots-Tag');
      if (response.headers.get('Content-Type')?.includes('text/html')) {
        // Static artifacts are noindex by default. Only public production HTML
        // loses the staging robots directives; article content stays untouched.
        response.headers.delete('ETag');
        response.headers.delete('Content-Length');
        return new HTMLRewriter().on('head meta', {
          element(element) {
            if (['robots', 'googlebot'].includes(element.getAttribute('name')?.toLowerCase())) element.remove();
          },
        }).transform(response);
      }
    }
    return response;
  },
};
