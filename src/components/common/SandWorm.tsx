'use client';

import React, { useEffect, useRef } from 'react';

/**
 * A doodled sandworm that chases the cursor and circles it when it gets close.
 * Idle, it swims through the dunes along the bottom of the screen. Click and it
 * roars and throws dust. Decorative: pointer-events none, hidden for touch and
 * reduced motion, and switchable from the navbar (localStorage 'sandworm').
 */

const N = 30;
const SPACING = 12;
const STORAGE_KEY = 'sandworm';

interface Puff {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
}

export default function SandWorm() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;

    let enabled = localStorage.getItem(STORAGE_KEY) !== 'off';
    let W = 0;
    let H = 0;
    let dpr = 1;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
    };
    resize();

    const segs = Array.from({ length: N }, (_, i) => ({
      x: -60 - i * SPACING,
      y: H * 0.9,
    }));
    const puffs: Puff[] = [];
    let mouseX = W / 2;
    let mouseY = H / 2;
    let lastMove = 0;
    let angle = 0;
    let roar = 0;
    let raf = 0;
    let last = performance.now();
    let prev = { x0: 0, y0: 0, x1: 0, y1: 0 };

    const onMove = (e: PointerEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      lastMove = performance.now();
    };
    const onDown = (e: PointerEvent) => {
      if (!enabled) return;
      roar = 1;
      const h = segs[0];
      for (let i = 0; i < 26; i++) {
        const a = Math.random() * Math.PI * 2;
        const s = 1 + Math.random() * 3.2;
        puffs.push({
          x: h.x,
          y: h.y,
          vx: Math.cos(a) * s,
          vy: Math.sin(a) * s - 1,
          life: 1,
        });
      }
      void e;
    };
    const onToggle = () => {
      enabled = localStorage.getItem(STORAGE_KEY) !== 'off';
      if (!enabled) ctx.clearRect(0, 0, canvas.width, canvas.height);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('resize', resize);
    window.addEventListener('sandworm-toggle', onToggle);

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (!enabled || document.hidden) {
        last = now;
        return;
      }
      const dt = Math.min(48, now - last) / 16.67;
      last = now;

      // ---- steer the head
      const head = segs[0];
      const chasing = now - lastMove < 4500;
      let tx: number;
      let ty: number;
      let speed: number;
      if (chasing) {
        const dist = Math.hypot(mouseX - head.x, mouseY - head.y);
        if (dist < 140) {
          angle += 0.028 * dt;
          tx = mouseX + Math.cos(angle) * 120;
          ty = mouseY + Math.sin(angle) * 120;
          speed = 5.2;
        } else {
          tx = mouseX;
          ty = mouseY;
          speed = Math.min(9.5, 2.8 + dist * 0.012);
        }
      } else {
        // swim through the dunes along the bottom
        tx = W * (0.5 + 0.42 * Math.sin(now * 0.00022));
        ty = H * (0.88 + 0.06 * Math.sin(now * 0.00051 + 1));
        speed = 2.4;
      }
      const dx = tx - head.x;
      const dy = ty - head.y;
      const d = Math.hypot(dx, dy) || 1;
      const step = Math.min(d, speed * dt);
      // gentle weave so the path is never a straight line
      const weave = Math.sin(now * 0.004) * 0.35;
      const nx = dx / d;
      const ny = dy / d;
      head.x += (nx - ny * weave) * step;
      head.y += (ny + nx * weave) * step;

      for (let i = 1; i < N; i++) {
        const p = segs[i - 1];
        const s = segs[i];
        const ax = p.x - s.x;
        const ay = p.y - s.y;
        const ad = Math.hypot(ax, ay) || 1;
        s.x = p.x - (ax / ad) * SPACING;
        s.y = p.y - (ay / ad) * SPACING;
      }

      roar = Math.max(0, roar - 0.025 * dt);
      for (let i = puffs.length - 1; i >= 0; i--) {
        const p = puffs[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 0.03 * dt;
        p.life -= 0.016 * dt;
        if (p.life <= 0) puffs.splice(i, 1);
      }
      // dust trail while moving
      if (step > 3 && Math.random() < 0.35) {
        puffs.push({
          x: head.x - nx * 14,
          y: head.y - ny * 14,
          vx: -nx * 0.6 + (Math.random() - 0.5) * 0.8,
          vy: -0.4 - Math.random() * 0.5,
          life: 0.55,
        });
      }

      // ---- draw (clear only the area used last frame + this frame)
      const dark = document.documentElement.classList.contains('dark');
      const fill = dark ? '#3b2432' : '#d9a35c';
      const ink = dark ? '#ff9a3c' : '#2a1608';
      const mouth = dark ? '#0d0710' : '#2a1608';
      const dust = dark ? '255,170,90' : '120,70,20';

      let x0 = Infinity;
      let y0 = Infinity;
      let x1 = -Infinity;
      let y1 = -Infinity;
      for (const s of segs) {
        x0 = Math.min(x0, s.x);
        y0 = Math.min(y0, s.y);
        x1 = Math.max(x1, s.x);
        y1 = Math.max(y1, s.y);
      }
      for (const p of puffs) {
        x0 = Math.min(x0, p.x);
        y0 = Math.min(y0, p.y);
        x1 = Math.max(x1, p.x);
        y1 = Math.max(y1, p.y);
      }
      const M = 90;
      x0 -= M;
      y0 -= M;
      x1 += M;
      y1 += M;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const cx0 = Math.min(x0, prev.x0);
      const cy0 = Math.min(y0, prev.y0);
      const cx1 = Math.max(x1, prev.x1);
      const cy1 = Math.max(y1, prev.y1);
      ctx.clearRect(cx0, cy0, cx1 - cx0, cy1 - cy0);
      prev = { x0, y0, x1, y1 };

      // dust
      for (const p of puffs) {
        ctx.fillStyle = `rgba(${dust},${Math.max(0, p.life) * 0.55})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.2 + (1 - p.life) * 3, 0, Math.PI * 2);
        ctx.fill();
      }

      // body outline points
      const left: Array<[number, number]> = [];
      const right: Array<[number, number]> = [];
      const widths: number[] = [];
      for (let i = 0; i < N; i++) {
        const s = segs[i];
        const nxt = segs[Math.min(N - 1, i + 1)];
        const prv = segs[Math.max(0, i - 1)];
        let tx2 = prv.x - nxt.x;
        let ty2 = prv.y - nxt.y;
        const tl = Math.hypot(tx2, ty2) || 1;
        tx2 /= tl;
        ty2 /= tl;
        const k = i / (N - 1);
        const w =
          (16 - 13 * Math.pow(k, 0.7)) *
          (1 + 0.1 * Math.sin(now * 0.005 - i * 0.7));
        widths.push(w);
        left.push([s.x - ty2 * w, s.y + tx2 * w]);
        right.push([s.x + ty2 * w, s.y - tx2 * w]);
      }

      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      const outline = () => {
        ctx.beginPath();
        ctx.moveTo(left[0][0], left[0][1]);
        for (let i = 1; i < N; i++) ctx.lineTo(left[i][0], left[i][1]);
        for (let i = N - 1; i >= 0; i--) ctx.lineTo(right[i][0], right[i][1]);
        ctx.closePath();
      };
      // sketchy offset shadow, then body
      ctx.save();
      ctx.translate(2.5, 3);
      outline();
      ctx.fillStyle = `rgba(${dust},0.22)`;
      ctx.fill();
      ctx.restore();
      outline();
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.lineWidth = 2.2;
      ctx.strokeStyle = ink;
      ctx.stroke();

      // segment rings
      ctx.lineWidth = 1.6;
      for (let i = 2; i < N - 1; i += 2) {
        const l = left[i];
        const r = right[i];
        const s = segs[i];
        const bx = s.x - segs[i - 1].x;
        const by = s.y - segs[i - 1].y;
        const bl = Math.hypot(bx, by) || 1;
        const bulge = 5 * (1 - i / N);
        ctx.beginPath();
        ctx.moveTo(l[0], l[1]);
        ctx.quadraticCurveTo(
          s.x + (bx / bl) * bulge,
          s.y + (by / bl) * bulge,
          r[0],
          r[1],
        );
        ctx.stroke();
      }

      // head: toothed maw facing the direction of travel
      const h1 = segs[1];
      const ang = Math.atan2(head.y - h1.y, head.x - h1.x);
      const R = widths[0] * (1.12 + 0.28 * roar);
      ctx.save();
      ctx.translate(head.x, head.y);
      ctx.rotate(ang);
      ctx.beginPath();
      ctx.ellipse(2, 0, R * 0.78, R, 0, 0, Math.PI * 2);
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.lineWidth = 2.4;
      ctx.strokeStyle = ink;
      ctx.stroke();
      const open = 0.6 + 0.08 * Math.sin(now * 0.006) + 0.3 * roar;
      ctx.beginPath();
      ctx.ellipse(4, 0, R * 0.62 * open, R * 0.78 * open, 0, 0, Math.PI * 2);
      ctx.fillStyle = mouth;
      ctx.fill();
      const teeth = 16;
      ctx.fillStyle = dark ? '#ffe3b0' : '#f7ecd0';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1;
      for (let i = 0; i < teeth; i++) {
        const a = (i / teeth) * Math.PI * 2;
        const rr = R * 0.78 * open;
        const rx = R * 0.62 * open;
        const bxp = 4 + Math.cos(a) * rx;
        const byp = Math.sin(a) * rr;
        const tipx = 4 + Math.cos(a) * rx * 0.45;
        const tipy = Math.sin(a) * rr * 0.45;
        const px = -Math.sin(a) * 2.6;
        const py = Math.cos(a) * 2.6;
        ctx.beginPath();
        ctx.moveTo(bxp + px, byp + py);
        ctx.lineTo(tipx, tipy);
        ctx.lineTo(bxp - px, byp - py);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('resize', resize);
      window.removeEventListener('sandworm-toggle', onToggle);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[45] h-full w-full"
    />
  );
}
