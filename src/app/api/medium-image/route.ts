import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';

// Serves Medium thumbnails through this site, with a small on-disk cache. A
// thumbnail loaded once keeps working even if Medium's CDN is unreachable later
// (and the browser only ever talks to this site).
const ALLOWED_HOSTS = new Set(['cdn-images-1.medium.com', 'miro.medium.com']);
const CACHE_DIR = path.join(tmpdir(), 'portfolio-medium-images');

export async function GET(request: Request) {
  const raw = new URL(request.url).searchParams.get('u');
  let target: URL;
  try {
    target = new URL(raw ?? '');
  } catch {
    return new Response('Bad request', { status: 400 });
  }
  if (target.protocol !== 'https:' || !ALLOWED_HOSTS.has(target.hostname)) {
    return new Response('Forbidden', { status: 403 });
  }

  const key = createHash('sha1').update(target.href).digest('hex');
  const file = path.join(CACHE_DIR, key);
  const headers = {
    'Cache-Control': 'public, max-age=86400, stale-while-revalidate=604800',
  };

  try {
    const cached = await readFile(file);
    const type = await readFile(`${file}.type`, 'utf8').catch(
      () => 'image/png',
    );
    return new Response(new Uint8Array(cached), {
      headers: { ...headers, 'Content-Type': type },
    });
  } catch {
    // not cached yet
  }

  try {
    // Try Medium directly; if that network path is blocked, fall back to a public
    // image relay (it only receives the public Medium image URL, nothing else).
    const sources = [
      target.href,
      `https://images.weserv.nl/?url=${encodeURIComponent(target.hostname + target.pathname)}&w=1024`,
    ];
    let upstream: Response | null = null;
    for (const source of sources) {
      try {
        const res = await fetch(source, {
          headers: { 'User-Agent': 'Mozilla/5.0 (portfolio image proxy)' },
          signal: AbortSignal.timeout(10000),
        });
        if (res.ok) {
          upstream = res;
          break;
        }
      } catch {
        // try the next source
      }
    }
    if (!upstream) return new Response('Upstream error', { status: 502 });
    const type = upstream.headers.get('content-type') ?? 'image/png';
    if (!type.startsWith('image/'))
      return new Response('Not an image', { status: 502 });
    const body = Buffer.from(await upstream.arrayBuffer());
    try {
      await mkdir(CACHE_DIR, { recursive: true });
      await writeFile(file, body);
      await writeFile(`${file}.type`, type);
    } catch {
      // read-only filesystem: serve without caching
    }
    return new Response(new Uint8Array(body), {
      headers: { ...headers, 'Content-Type': type },
    });
  } catch {
    return new Response('Medium is unreachable', { status: 502 });
  }
}
