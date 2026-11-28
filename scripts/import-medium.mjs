#!/usr/bin/env node
/**
 * Imports posts from a Medium RSS feed as external-linked markdown entries in src/content/blog/.
 *
 *   node scripts/import-medium.mjs [feedUrl]        (default: https://medium.com/feed/@anilgaddamatwork)
 *
 * Medium's RSS only exposes a short snippet for most stories, so each entry stores the snippet + an
 * `externalUrl` pointing at the full story. Existing files are skipped unless you pass --force.
 * Run it again any time to pull in new stories; or just write a normal .md post instead.
 */
import { writeFileSync, existsSync } from 'node:fs';

const feed = process.argv.slice(2).find((a) => a.startsWith('http')) ?? 'https://medium.com/feed/@anilgaddamatwork';
const force = process.argv.includes('--force');
const xml = await (await fetch(feed, { headers: { 'user-agent': 'Mozilla/5.0' } })).text();

const decode = (s) => s
  .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
  .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d))
  .replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const cdata = (s) => (s ?? '').replace(/^<!\[CDATA\[|\]\]>$/g, '');
const tag = (block, name) => cdata(block.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`))?.[1]?.trim());
const q = (s) => JSON.stringify(s);

// Keep the blog's tag set small and consistent: every Medium tag / title word is mapped onto one of these.
// To add a new broad tag, add it to ALLOWED and give it keywords below (matched as substrings, case-insensitive).
const ALLOWED = ['ai', 'engineering', 'python', 'devops', 'security', 'healthcare'];
const TAG_KEYWORDS = {
  ai: ['ai', 'llm', 'agent', 'claude', 'gpt', 'machine-learning', 'ml', 'rag', 'mls'],
  python: ['python', 'pip', 'poetry', 'django', 'flask'],
  devops: ['devops', 'kubernetes', 'helm', 'observability', 'new-relic', 'docker', 'ci-cd', 'cloud', 'openshift', 'monitoring'],
  security: ['security', 'devsecops', 'secrets', 'leak', 'vulnerab'],
  healthcare: ['health', 'medical', 'claims', 'billing'],
};
function normalizeTags(mediumTags, title) {
  const hay = [...mediumTags, title].map((t) => t.toLowerCase().replace(/\s+/g, '-'));
  const out = new Set();
  for (const [tag, kws] of Object.entries(TAG_KEYWORDS)) {
    // short keywords (ai, ml, rag, pip) must match a whole hyphen-separated word
    if (hay.some((h) => kws.some((k) => (k.length <= 4 ? h.split('-').includes(k) : h.includes(k))))) out.add(tag);
  }
  if (out.size === 0) out.add('engineering'); // general software posts
  return ALLOWED.filter((t) => out.has(t)).slice(0, 3);
}

let n = 0;
for (const item of xml.split('<item>').slice(1)) {
  const title = decode(tag(item, 'title'));
  const link = decode(tag(item, 'link')).split('?')[0];
  const date = new Date(tag(item, 'pubDate')).toISOString().slice(0, 10);
  const tags = [...item.matchAll(/<category><!\[CDATA\[(.*?)\]\]><\/category>/g)].map((m) => m[1]);
  const html = tag(item, 'content:encoded') || tag(item, 'description');
  const clean = (h) => decode(h.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();
  const snip = clean(html.match(/<p class="medium-feed-snippet">([\s\S]*?)<\/p>/)?.[1] ?? '');
  const text = (/^Photo by/i.test(snip) ? '' : snip)
    || [...html.matchAll(/<p>([\s\S]*?)<\/p>/g)].map((m) => clean(m[1])).find((t) => t.length > 40 && !/^Photo by/i.test(t))
    || '';
  const cover = html.match(/<img[^>]+src="([^"]+)"/)?.[1];
  let slug = link.split('/').pop().replace(/-[0-9a-f]{10,12}$/, '');
  if (slug.length > 60) slug = slug.slice(0, 60).replace(/-[^-]*$/, ''); // cut at a word boundary
  slug = slug.replace(/-+$/, '');
  const file = `src/content/blog/${slug}.md`;
  if (existsSync(file) && !force) { console.log('skip  ', file); continue; }
  const fm = [
    '---', `title: ${q(title)}`, `description: ${q(text || title)}`, `date: ${date}`,
    `tags: ${JSON.stringify(normalizeTags(tags, title))}`, 'draft: false', `externalUrl: ${q(link)}`,
    ...(cover ? [`cover: ${q(cover)}`] : []), '---', '',
    `${text}`, '', `_Originally published on [Medium](${link})._`, '',
  ].join('\n');
  writeFileSync(file, fm);
  console.log('wrote ', file);
  n++;
}
console.log(`\n${n} new post(s) imported.`);
