'use client';

import { useEffect, useRef } from 'react';

type Effect = 'network' | 'rain';

function brandColor(): [number, number, number] {
  const probe = document.createElement('span');
  probe.style.color = getComputedStyle(document.documentElement)
    .getPropertyValue('--brand')
    .trim();
  document.body.appendChild(probe);
  const m = getComputedStyle(probe).color.match(/\d+(\.\d+)?/g);
  probe.remove();
  return m ? [Number(m[0]), Number(m[1]), Number(m[2])] : [143, 208, 255];
}

/** Fixed, full-screen animated backdrop drawn on a canvas behind the page. */
export default function BackgroundCanvas({ effect }: { effect: Effect }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduce = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    let [r, g, b] = brandColor();
    const rgba = (a: number) => `rgba(${r},${g},${b},${a})`;

    let w = 0;
    let h = 0;
    let dpr = 1;
    const mouse = { x: -9999, y: -9999 };

    type Node = { x: number; y: number; vx: number; vy: number };
    type Packet = { a: number; b: number; t: number; speed: number };
    let nodes: Node[] = [];
    let packets: Packet[] = [];
    let cols: { y: number; speed: number; len: number; chars: string[] }[] = [];
    const GLYPHS = '01{}[]<>/=;:+*#$%&';
    const randGlyph = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
    const LINK = 150;
    const FONT = 15;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (effect === 'network') {
        const count = Math.min(110, Math.floor((w * h) / 14000));
        nodes = Array.from({ length: count }, () => ({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
        }));
        packets = [];
      } else {
        const n = Math.floor(w / (FONT * 1.3));
        cols = Array.from({ length: n }, () => ({
          y: Math.random() * h,
          speed: 0.6 + Math.random() * 1.6,
          len: 8 + Math.floor(Math.random() * 14),
          chars: Array.from({ length: 22 }, randGlyph),
        }));
      }
    };

    const drawNetwork = () => {
      ctx.clearRect(0, 0, w, h);
      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
        const dx = mouse.x - n.x;
        const dy = mouse.y - n.y;
        const d = Math.hypot(dx, dy);
        if (d < 180 && d > 1) {
          n.x += (dx / d) * 0.35;
          n.y += (dy / d) * 0.35;
        }
      }
      // links
      const links: [number, number, number][] = [];
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const d = Math.hypot(
            nodes[i].x - nodes[j].x,
            nodes[i].y - nodes[j].y,
          );
          if (d < LINK) {
            links.push([i, j, d]);
            ctx.strokeStyle = rgba(0.3 * (1 - d / LINK));
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
        const dm = Math.hypot(nodes[i].x - mouse.x, nodes[i].y - mouse.y);
        if (dm < 200) {
          ctx.strokeStyle = rgba(0.5 * (1 - dm / 200));
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }
      // nodes
      ctx.fillStyle = rgba(0.7);
      for (const n of nodes) {
        ctx.beginPath();
        ctx.arc(n.x, n.y, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
      // data packets travelling along links
      if (links.length && packets.length < 26 && Math.random() < 0.12) {
        const [a, b2] = links[Math.floor(Math.random() * links.length)];
        packets.push({ a, b: b2, t: 0, speed: 0.012 + Math.random() * 0.014 });
      }
      packets = packets.filter((p) => p.t < 1);
      for (const p of packets) {
        p.t += p.speed;
        const A = nodes[p.a];
        const B = nodes[p.b];
        const x = A.x + (B.x - A.x) * p.t;
        const y = A.y + (B.y - A.y) * p.t;
        const grad = ctx.createRadialGradient(x, y, 0, x, y, 10);
        grad.addColorStop(0, rgba(0.95));
        grad.addColorStop(1, rgba(0));
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(x, y, 10, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const drawRain = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.font = `${FONT}px ui-monospace, SFMono-Regular, Menlo, monospace`;
      ctx.textAlign = 'center';
      cols.forEach((c, i) => {
        c.y += c.speed;
        if (Math.random() < 0.04)
          c.chars[Math.floor(Math.random() * c.chars.length)] = randGlyph();
        if (c.y - c.len * FONT > h) {
          c.y = -Math.random() * 200;
          c.speed = 0.6 + Math.random() * 1.6;
        }
        const x = i * FONT * 1.3 + FONT;
        const near = Math.hypot(x - mouse.x, c.y - mouse.y) < 160;
        for (let k = 0; k < c.len; k++) {
          const a = (1 - k / c.len) * (k === 0 ? 0.55 : 0.17) * (near ? 1.8 : 1);
          ctx.fillStyle = rgba(Math.min(a, 1));
          ctx.fillText(c.chars[k % c.chars.length], x, c.y - k * FONT);
        }
      });
    };

    const draw = effect === 'network' ? drawNetwork : drawRain;
    let raf = 0;
    const loop = () => {
      draw();
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const onLeave = () => {
      mouse.x = mouse.y = -9999;
    };
    const onVisibility = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden && !reduce) raf = requestAnimationFrame(loop);
    };
    // Re-read the brand colour when the theme (light/dark) changes.
    const themeObserver = new MutationObserver(() => {
      [r, g, b] = brandColor();
      if (reduce) draw();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    resize();
    if (reduce) draw();
    else raf = requestAnimationFrame(loop);
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      cancelAnimationFrame(raf);
      themeObserver.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [effect]);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10"
    />
  );
}
