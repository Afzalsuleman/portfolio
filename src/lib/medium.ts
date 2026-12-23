import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';

import savedPosts from '@/data/medium-posts.json';

// Reads the public Medium RSS feed for the profile below. Server-side only.
// The Next.js fetch cache refreshes it every hour, so new Medium posts appear
// on /blog without any code change. If Medium cannot be reached, the last cached
// feed is used, then the saved copy in src/data/medium-posts.json, so the cards
// always show.

export const MEDIUM_PROFILE_URL = 'https://medium.com/@afzalsulemani9939';
const FEED_URL = 'https://medium.com/feed/@afzalsulemani9939';

export interface MediumPost {
  title: string;
  url: string;
  date: string; // ISO
  tags: string[];
  summary: string;
  image: string; // '' when the post has no image
}

function decode(text: string): string {
  return text
    .replace(/&#x([0-9a-f]+);/gi, (_, h) =>
      String.fromCodePoint(parseInt(h, 16)),
    )
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&nbsp;/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/&apos;|&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
}

function tagText(xml: string, tag: string): string {
  const m = xml.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`));
  if (!m) return '';
  return m[1]
    .replace(/^\s*<!\[CDATA\[/, '')
    .replace(/\]\]>\s*$/, '')
    .trim();
}

function parseItem(item: string): MediumPost | null {
  const title = decode(tagText(item, 'title')).replace(/^[\s\uFE0F]+/, '');
  const link = tagText(item, 'link');
  if (!title || !link) return null;

  const pub = tagText(item, 'pubDate');
  const date = pub ? new Date(pub).toISOString() : '';
  const tags = [
    ...item.matchAll(/<category><!\[CDATA\[([^\]]+)\]\]><\/category>/g),
  ].map((m) => m[1]);

  const html = tagText(item, 'content:encoded');
  const img = [...html.matchAll(/<img[^>]+src="([^"]+)"/g)]
    .map((m) => m[1])
    .find((src) => !src.includes('/_/stat'));
  const paragraphs = [...html.matchAll(/<p>([\s\S]*?)<\/p>/g)]
    .map((m) =>
      decode(m[1].replace(/<[^>]+>/g, ' '))
        .replace(/\s+/g, ' ')
        .trim(),
    )
    .filter((p) => p.length > 40);
  const summary = (paragraphs[0] ?? '').slice(0, 200).replace(/\s+\S*$/, '…');

  return {
    title,
    url: link.split('?')[0],
    date,
    tags: tags.slice(0, 3),
    summary,
    image: img ? `/api/medium-image?u=${encodeURIComponent(img)}` : '',
  };
}

const FEED_CACHE = path.join(tmpdir(), 'portfolio-medium-feed.json');

async function readFeedCache(): Promise<MediumPost[]> {
  try {
    const cached = JSON.parse(
      await readFile(FEED_CACHE, 'utf8'),
    ) as MediumPost[];
    return cached.length > 0 ? cached : savedPosts;
  } catch {
    return savedPosts;
  }
}

export async function getMediumPosts(): Promise<MediumPost[]> {
  try {
    const res = await fetch(FEED_URL, {
      next: { revalidate: 3600 },
      headers: { 'User-Agent': 'Mozilla/5.0 (portfolio feed reader)' },
    });
    if (!res.ok) return readFeedCache();
    const xml = await res.text();
    const posts = xml
      .split('<item>')
      .slice(1)
      .map((chunk) => parseItem(chunk.split('</item>')[0]))
      .filter((p): p is MediumPost => p !== null);
    if (posts.length > 0) {
      try {
        await mkdir(path.dirname(FEED_CACHE), { recursive: true });
        await writeFile(FEED_CACHE, JSON.stringify(posts));
      } catch {
        // read-only filesystem: skip the cache
      }
    }
    return posts.length > 0 ? posts : readFeedCache();
  } catch {
    return readFeedCache();
  }
}
