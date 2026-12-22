'use client';

import React, { useEffect, useRef, useState } from 'react';

/**
 * One letter of the name that periodically turns into a dollar sign, then dust
 * on the wind, then gathers back into the letter. The DOM glyph stays the real
 * text (accessible, copyable); the canvas is a decorative overlay that takes
 * over only while the animation runs.
 */

const PAD = { left: 50, right: 560, top: 170, bottom: 170 };
const COUNT = 1300;
const T = { appear: 250, morph: 1100, hold: 950, disperse: 1500, gather: 1300 };
const TOTAL = T.appear + T.morph + T.hold + T.disperse + T.gather;

const ease = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const clamp01 = (n: number) => Math.max(0, Math.min(1, n));

interface Particle {
  sx: number;
  sy: number;
  dx: number;
  dy: number;
  wx: number;
  wy: number;
  delay: number;
  swirl: number;
  seed: number;
}

function stretchKeyword(value: string) {
  const n = parseFloat(value);
  if (!Number.isFinite(n)) return 'normal';
  if (n >= 125) return 'expanded';
  if (n >= 112) return 'semi-expanded';
  if (n <= 75) return 'condensed';
  return 'normal';
}

const STROKE = 2.5; // matches .text-outline (-webkit-text-stroke)

function prepare(ctx: CanvasRenderingContext2D, slot: HTMLElement) {
  const cs = getComputedStyle(slot);
  ctx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
  if ('fontStretch' in ctx) {
    (ctx as unknown as { fontStretch: string }).fontStretch = stretchKeyword(
      cs.fontStretch,
    );
  }
  ctx.textBaseline = 'alphabetic';
  ctx.lineJoin = 'round';
  ctx.lineWidth = STROKE;
}

/** Where a glyph is drawn so it sits in the slot like the real letter. */
function place(
  ctx: CanvasRenderingContext2D,
  slot: HTMLElement,
  glyph: string,
) {
  const rect = slot.getBoundingClientRect();
  const m = ctx.measureText(glyph);
  const ascent =
    m.fontBoundingBoxAscent ?? parseFloat(getComputedStyle(slot).fontSize) * 0.9;
  return {
    x: PAD.left + (rect.width - m.width) / 2,
    y: PAD.top + ascent,
  };
}

function samplePoints(
  glyph: string,
  slot: HTMLElement,
  w: number,
  h: number,
  dpr: number,
) {
  const off = document.createElement('canvas');
  off.width = Math.round(w * dpr);
  off.height = Math.round(h * dpr);
  const ctx = off.getContext('2d', { willReadFrequently: true });
  if (!ctx) return { pts: [] as Array<[number, number]>, x: 0, y: 0 };
  ctx.scale(dpr, dpr);
  prepare(ctx, slot);
  ctx.strokeStyle = '#000';
  const { x, y } = place(ctx, slot, glyph);
  ctx.strokeText(glyph, x, y);

  const data = ctx.getImageData(0, 0, off.width, off.height).data;
  const pts: Array<[number, number]> = [];
  const step = Math.max(1, Math.round(dpr * 1.4));
  for (let py = 0; py < off.height; py += step) {
    for (let px = 0; px < off.width; px += step) {
      if (data[(py * off.width + px) * 4 + 3] > 110) {
        pts.push([px / dpr, py / dpr]);
      }
    }
  }
  for (let i = pts.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pts[i], pts[j]] = [pts[j], pts[i]];
  }
  return { pts, x, y };
}

export default function DustLetter({
  char,
  alt = '$',
}: {
  char: string;
  alt?: string;
}) {
  const slotRef = useRef<HTMLSpanElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [running, setRunning] = useState(false);
  const busy = useRef(false);
  const play = useRef<() => void>(() => {});

  useEffect(() => {
    const slot = slotRef.current;
    const canvas = canvasRef.current;
    if (!slot || !canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let raf = 0;
    let timer = 0;
    let stopped = false;

    const start = async () => {
      if (busy.current || stopped || document.hidden) return;
      busy.current = true;
      try {
        await document.fonts.ready;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const rect = slot.getBoundingClientRect();
        const W = rect.width + PAD.left + PAD.right;
        const H = rect.height + PAD.top + PAD.bottom;
        canvas.width = Math.round(W * dpr);
        canvas.height = Math.round(H * dpr);
        canvas.style.width = `${W}px`;
        canvas.style.height = `${H}px`;
        canvas.style.left = `${-PAD.left}px`;
        canvas.style.top = `${-PAD.top}px`;

        const A = samplePoints(char, slot, W, H, dpr);
        const B = samplePoints(alt, slot, W, H, dpr);
        const a = A.pts;
        const b = B.pts;
        if (a.length < 40 || b.length < 40) {
          busy.current = false;
          return;
        }
        const particles: Particle[] = Array.from({ length: COUNT }, (_, i) => {
          const s = a[i % a.length];
          const d = b[(i * 7 + 3) % b.length];
          return {
            sx: s[0],
            sy: s[1],
            dx: d[0],
            dy: d[1],
            wx: 130 + Math.random() * 420,
            wy: -110 + Math.random() * 220,
            delay: Math.random() * 0.3,
            swirl: (Math.random() - 0.5) * 70,
            seed: Math.random() * 6.28,
          };
        });

        const root = getComputedStyle(document.documentElement);
        const brand = root.getPropertyValue('--brand').trim() || '#b4440e';
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          busy.current = false;
          return;
        }

        setRunning(true);
        const t0 = performance.now();
        const frame = (now: number) => {
          const t = now - t0;
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          ctx.clearRect(0, 0, W, H);
          const tMorph = t - T.appear;
          const tHold = tMorph - T.morph;
          const tDisp = tHold - T.hold;
          const tGather = tDisp - T.disperse;

          // Solid outlines (same stroke as the real text) for the letter and the dollar.
          prepare(ctx, slot);
          ctx.strokeStyle = brand;
          const solid = (glyph: string, at: { x: number; y: number }, k: number) => {
            if (k <= 0) return;
            ctx.globalAlpha = Math.min(1, k);
            ctx.strokeText(glyph, at.x, at.y);
            ctx.globalAlpha = 1;
          };
          const solidS =
            tMorph < 0
              ? 1
              : tGather > T.gather - 300
                ? clamp01((tGather - (T.gather - 300)) / 300)
                : tMorph < 180
                  ? 1 - tMorph / 180
                  : 0;
          const solidD =
            tHold >= 0 && tDisp < 0
              ? clamp01(tHold / 300)
              : tDisp >= 0 && tDisp < 200
                ? 1 - tDisp / 200
                : 0;
          solid(char, A, solidS);
          solid(alt, B, solidD);
          const dots = tMorph < 0 ? 0 : tHold >= 0 && tDisp < 0 ? 1 - solidD : 1;
          ctx.fillStyle = brand;

          for (const p of particles) {
            let x = p.sx;
            let y = p.sy;
            let alpha = 1;
            let size = 1.7;
            if (tMorph < 0) {
              // appear: sit on the letter
            } else if (tHold < 0) {
              const k = ease(clamp01((tMorph / T.morph - p.delay) / 0.7));
              x = p.sx + (p.dx - p.sx) * k + Math.sin(k * Math.PI) * p.swirl;
              y = p.sy + (p.dy - p.sy) * k - Math.sin(k * Math.PI) * p.swirl * 0.6;
            } else if (tDisp < 0) {
              x = p.dx + Math.sin(now / 160 + p.seed) * 0.9;
              y = p.dy + Math.cos(now / 190 + p.seed) * 0.9;
              size = 1.7 + 0.5 * Math.sin(now / 220 + p.seed);
            } else if (tGather < 0) {
              const k = ease(clamp01((tDisp / T.disperse - p.delay) / 0.7));
              x = p.dx + p.wx * k + Math.sin(now / 260 + p.seed) * 14 * k;
              y = p.dy + p.wy * k + Math.cos(now / 230 + p.seed) * 14 * k;
              alpha = 1 - 0.65 * k;
              size = 2.5 - 0.5 * k;
            } else {
              const k = ease(clamp01((tGather / T.gather - p.delay) / 0.7));
              const ex = p.dx + p.wx;
              const ey = p.dy + p.wy;
              x = ex + (p.sx - ex) * k;
              y = ey + (p.sy - ey) * k;
              alpha = 0.35 + 0.65 * k;
              size = 2 - 0.3 * k;
            }
            ctx.globalAlpha = alpha * dots;
            ctx.fillRect(x - size / 2, y - size / 2, size, size);
          }
          ctx.globalAlpha = 1;

          if (t < TOTAL && !stopped) {
            raf = requestAnimationFrame(frame);
          } else {
            ctx.clearRect(0, 0, W, H);
            setRunning(false);
            busy.current = false;
          }
        };
        raf = requestAnimationFrame(frame);
      } catch {
        busy.current = false;
        setRunning(false);
      }
    };

    play.current = start;
    const loop = () => {
      start();
      timer = window.setTimeout(loop, TOTAL + 9000);
    };
    timer = window.setTimeout(loop, 2600);

    return () => {
      stopped = true;
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
      busy.current = false;
    };
  }, [char, alt]);

  return (
    <span
      ref={slotRef}
      className="relative inline-block cursor-default"
      onPointerEnter={() => play.current()}
    >
      <span
        style={{ opacity: running ? 0 : 1, transition: 'opacity 120ms' }}
      >
        {char}
      </span>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute"
      />
    </span>
  );
}
