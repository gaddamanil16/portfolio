import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts } from '../lib/utils';
import { profile } from '../data/site';

export async function GET(context: APIContext) {
  const posts = (await getPosts()).filter((p) => !p.data.draft);
  return rss({
    title: `${profile.name} — Blog`,
    description: profile.description,
    site: context.site!,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.date,
      link: p.data.externalUrl ?? `/blog/${p.id}/`,
      categories: p.data.tags,
    })),
  });
}
