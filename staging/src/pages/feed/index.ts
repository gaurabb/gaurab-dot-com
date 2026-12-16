import { renderFeed, RSS_CONTENT_TYPE } from '../../data/feed.mjs';
export function GET() {
  return new Response(renderFeed(), { headers: { 'Content-Type': RSS_CONTENT_TYPE } });
}
