import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import fallbackData from '../data/youtube-fallback.json'; // bundled, so it is always available at build time
import { media } from '../data/media';

export interface Video { id: string; title: string; published: string }
export interface VideoResult { videos: Video[]; source: 'live' | 'fallback'; fetchedAt: string }

const FALLBACK_PATH = join(process.cwd(), 'src/data/youtube-fallback.json');
const UA = { 'user-agent': 'Mozilla/5.0 (compatible; portfolio-build)', 'accept-language': 'en' };
const decode = (s: string) =>
  s.replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d))
    .replace(/&quot;/g, '"').replace(/&apos;|&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

async function get(url: string) {
  const res = await fetch(url, { headers: UA, signal: AbortSignal.timeout(8000) });
  if (!res.ok) throw new Error(`${url} → HTTP ${res.status}`);
  return res.text();
}

async function fetchLive(): Promise<Video[]> {
  let id = media.youtube.channelId;
  if (!id) {
    const html = await get(media.youtube.url);
    id = html.match(/channel_id=(UC[\w-]{20,})/)?.[1] ?? html.match(/"channelId":"(UC[\w-]{20,})"/)?.[1] ?? '';
    if (!id) throw new Error('could not resolve channel id from handle page');
  }
  const xml = await get(`https://www.youtube.com/feeds/videos.xml?channel_id=${id}`);
  const videos = xml.split('<entry>').slice(1).map((e) => ({
    id: e.match(/<yt:videoId>(.*?)<\/yt:videoId>/)?.[1] ?? '',
    title: decode(e.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? ''),
    published: e.match(/<published>(.*?)<\/published>/)?.[1] ?? '',
  })).filter((v) => v.id && v.title);
  if (!videos.length) throw new Error('feed had no entries');
  return videos;
}

let cached: Promise<VideoResult> | undefined;

/** Latest videos. Fetched once per build; falls back to src/data/youtube-fallback.json and never throws. */
export function getLatestVideos(): Promise<VideoResult> {
  cached ??= (async () => {
    try {
      const videos = (await fetchLive()).slice(0, media.youtube.count);
      const fetchedAt = new Date().toISOString();
      try { writeFileSync(FALLBACK_PATH, JSON.stringify({ fetchedAt, videos }, null, 2) + '\n'); } catch { /* read-only fs is fine */ }
      console.log(`[youtube] live: fetched ${videos.length} videos`);
      return { videos, source: 'live' as const, fetchedAt };
    } catch (err) {
      console.warn(`[youtube] fetch failed (${(err as Error).message}); using youtube-fallback.json`);
      const data = fallbackData;
      return { videos: (data.videos as Video[]).slice(0, media.youtube.count), source: 'fallback' as const, fetchedAt: data.fetchedAt as string };
    }
  })();
  return cached;
}

export const thumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
export const watchUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`;
