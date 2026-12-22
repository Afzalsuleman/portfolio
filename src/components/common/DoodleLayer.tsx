'use client';

import React, { useEffect, useRef, useState } from 'react';

/**
 * Review build: four Dune doodles on one fixed canvas, switchable from a small
 * dropdown (bottom left). All are decorative silhouettes with pointer-events
 * none. Remove the dropdown once one is chosen.
 */

type Mode = 'off' | 'ornithopter' | 'mouse' | 'fremen' | 'hawk';

const OPTIONS: Array<{ value: Mode; label: string }> = [
  { value: 'off', label: 'Off' },
  { value: 'ornithopter', label: 'Ornithopter (scroll)' },
  { value: 'mouse', label: "Muad'Dib mouse (cursor)" },
  { value: 'fremen', label: 'Fremen walker (scroll)' },
  { value: 'hawk', label: 'Desert hawk (cursor)' },
];
const STORAGE_KEY = 'doodle';

interface Env {
  ctx: CanvasRenderingContext2D;
  W: number;
  H: number;
  t: number;
  dt: number;
  ink: string;
  paper: string;
  accent: string;
  mouse: { x: number; y: number; moved: number };
  scrollP: number;
  scrollDir: number; // smoothed -1..1
  scrollSpeed: number; // px per frame, smoothed absolute
  scrollY: number;
}

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (n: number, a: number, b: number) => Math.max(a, Math.min(b, n));

/* ------------------------------------------------------------------ */
/* 1. Ornithopter: a dragonfly-winged flyer that crosses the sky as you scroll */
/* ------------------------------------------------------------------ */
interface OrnState {
  x: number;
  y: number;
  dir: number;
  tilt: number;
}
function drawOrnithopter(env: Env, s: OrnState) {
  const { ctx, W, H, t } = env;
  const targetX = lerp(0.06, 0.9, env.scrollP) * W;
  const targetY = H * (0.2 + 0.07 * Math.sin(env.scrollP * Math.PI * 3));
  const px = s.x;
  s.x = lerp(s.x, targetX, 0.05);
  s.y = lerp(s.y, targetY + Math.sin(t * 0.0021) * 9, 0.08);
  const vx = s.x - px;
  if (Math.abs(env.scrollDir) > 0.15) s.dir = env.scrollDir > 0 ? 1 : -1;
  s.tilt = lerp(s.tilt, clamp(vx * 0.05, -0.35, 0.35), 0.1);

  ctx.save();
  ctx.translate(s.x, s.y);
  ctx.scale(s.dir, 1);
  ctx.rotate(s.tilt * s.dir);
  const sc = clamp(W / 1300, 0.7, 1.15) * 1.35;
  ctx.scale(sc, sc);
  ctx.fillStyle = env.ink;
  ctx.strokeStyle = env.ink;

  // wings: two pairs beating in alternation (a ghost frame shows the blur)
  const wing = (px2: number, phase: number, len: number) => {
    for (const ghost of [0.32, 0]) {
      const a = -0.5 + 0.95 * Math.sin(t * 0.03 + phase - ghost * 2.2);
      ctx.save();
      ctx.translate(px2, -5);
      ctx.rotate(a - Math.PI / 2 + 0.55);
      ctx.globalAlpha = ghost ? 0.22 : 0.6;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(len * 0.55, -7, len, -1.5);
      ctx.quadraticCurveTo(len * 0.55, 4, 0, 1.6);
      ctx.fill();
      ctx.restore();
    }
    ctx.globalAlpha = 1;
  };
  wing(8, 0, 50);
  wing(-8, Math.PI, 46);

  // tail boom + fin
  ctx.beginPath();
  ctx.moveTo(-18, -2.4);
  ctx.lineTo(-62, -3.6);
  ctx.lineTo(-62, -1.6);
  ctx.lineTo(-18, 3);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-62, -3.6);
  ctx.lineTo(-68, -12);
  ctx.lineTo(-57, -3.6);
  ctx.closePath();
  ctx.fill();

  // fuselage
  ctx.beginPath();
  ctx.ellipse(0, 0, 25, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  // canopy (a lighter window)
  ctx.globalAlpha = 0.9;
  ctx.fillStyle = env.paper;
  ctx.beginPath();
  ctx.ellipse(13, -2.5, 8, 3.6, -0.15, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
  // skids
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-10, 8);
  ctx.lineTo(-12, 13);
  ctx.lineTo(10, 13);
  ctx.moveTo(8, 8);
  ctx.lineTo(10, 13);
  ctx.stroke();
  ctx.restore();
}

/* ------------------------------------------------------------------ */
/* 2. Muad'Dib: the desert kangaroo mouse that follows the cursor */
/* ------------------------------------------------------------------ */
interface MouseState {
  x: number;
  y: number;
  dir: number;
  hop: number;
  wander: number;
}
function drawMouse(env: Env, s: MouseState) {
  const { ctx, W, H, t, dt } = env;
  const idle = t - env.mouse.moved > 5000;
  let tx = env.mouse.x;
  let ty = env.mouse.y;
  if (idle) {
    tx = W * (0.5 + 0.38 * Math.sin(t * 0.0002));
    ty = H - 40;
  }
  const dx = tx - s.x;
  const dy = ty - s.y;
  const dist = Math.hypot(dx, dy);
  const stopAt = idle ? 8 : 64;
  const moving = dist > stopAt;
  if (moving) {
    const sp = Math.min(7.5, 2 + dist * 0.02) * dt;
    s.x += (dx / dist) * sp;
    s.y += (dy / dist) * sp;
    s.hop += 0.2 * dt * (sp / 4 + 0.6);
    s.dir = dx >= 0 ? 1 : -1;
  } else {
    s.hop *= 0.9;
  }
  const bounce = moving ? Math.abs(Math.sin(s.hop)) : 0;
  const lift = bounce * 15;
  const squash = moving ? 1 - 0.14 * (1 - bounce) : 1;

  ctx.save();
  ctx.translate(s.x, s.y);
  // ground shadow
  ctx.globalAlpha = 0.22;
  ctx.fillStyle = env.ink;
  ctx.beginPath();
  ctx.ellipse(0, 1, 10 - lift * 0.2, 2.4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.translate(0, -lift);
  ctx.scale(s.dir * 1.45, squash * 1.45);
  ctx.fillStyle = env.ink;
  ctx.strokeStyle = env.ink;
  ctx.lineCap = 'round';

  // tail with a tuft
  ctx.lineWidth = 1.7;
  ctx.beginPath();
  ctx.moveTo(-8, -8);
  ctx.bezierCurveTo(-18, -8, -18, -22, -26, -20);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(-26.5, -20.5, 3.2, 1.7, -0.4, 0, Math.PI * 2);
  ctx.fill();
  // big hind leg
  ctx.beginPath();
  ctx.ellipse(-3, -6.5, 5.6, 3.6, -0.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.lineWidth = 2.3;
  ctx.beginPath();
  ctx.moveTo(-1, -4);
  ctx.lineTo(3, -1);
  ctx.lineTo(8, -0.6);
  ctx.stroke();
  // body
  ctx.beginPath();
  ctx.ellipse(1, -11, 9.5, 6.4, -0.25, 0, Math.PI * 2);
  ctx.fill();
  // head, snout
  ctx.beginPath();
  ctx.arc(10, -15.5, 5.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(13, -18);
  ctx.lineTo(19, -14.6);
  ctx.lineTo(13.5, -12.5);
  ctx.closePath();
  ctx.fill();
  // ears (twitch while sitting)
  const twitch = moving ? 0 : Math.sin(t * 0.009) * 0.18;
  ctx.save();
  ctx.translate(8, -19.5);
  ctx.rotate(-0.35 + twitch);
  ctx.beginPath();
  ctx.ellipse(0, -4.4, 2.5, 5.4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  // eye
  ctx.fillStyle = env.paper;
  ctx.beginPath();
  ctx.arc(12, -16.6, 1.1, 0, Math.PI * 2);
  ctx.fill();
  // little front paw
  ctx.fillStyle = env.ink;
  ctx.beginPath();
  ctx.ellipse(9, -7.6, 2.2, 1.4, 0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/* ------------------------------------------------------------------ */
/* 3. Fremen walker: strolls along the dune crest as you scroll */
/* ------------------------------------------------------------------ */
// The mid dune path of the backdrop (viewBox 1440x400), as cubic segments.
const DUNE: Array<[number, number, number, number, number, number, number, number]> = [
  [0, 292, 200, 232, 380, 302, 600, 252],
  [600, 252, 820, 202, 1000, 204, 1200, 262],
  [1200, 262, 1400, 320, 1400, 282, 1440, 250],
];
function duneY(x: number) {
  for (const [x0, y0, x1, y1, x2, y2, x3, y3] of DUNE) {
    if (x < x0 || x > x3) continue;
    let lo = 0;
    let hi = 1;
    for (let i = 0; i < 24; i++) {
      const m = (lo + hi) / 2;
      const u = 1 - m;
      const bx = u * u * u * x0 + 3 * u * u * m * x1 + 3 * u * m * m * x2 + m * m * m * x3;
      if (bx < x) lo = m;
      else hi = m;
    }
    const m = (lo + hi) / 2;
    const u = 1 - m;
    return u * u * u * y0 + 3 * u * u * m * y1 + 3 * u * m * m * y2 + m * m * m * y3;
  }
  return 280;
}

interface FremenState {
  x: number;
  dir: number;
  phase: number;
  look: number;
}
function drawFremen(env: Env, s: FremenState) {
  const { ctx, W, H, t } = env;
  const targetX = lerp(0.04, 0.93, env.scrollP) * W;
  const prev = s.x;
  s.x = lerp(s.x, targetX, 0.06);
  const vx = s.x - prev;
  const walking = Math.abs(vx) > 0.15;
  if (Math.abs(vx) > 0.15) s.dir = vx > 0 ? 1 : -1;
  // Fremen walk without rhythm: an irregular stride, so the worms do not notice
  if (walking) s.phase += Math.abs(vx) * 0.09 * (1 + 0.45 * Math.sin(t * 0.0037));
  s.look = lerp(s.look, walking ? 0 : 1, 0.05);

  const dune = H * 0.28;
  const gy = H - dune + (duneY(s.x / W * 1440) / 400) * dune;
  const sc = clamp(W / 1300, 0.85, 1.3) * 1.5;

  ctx.save();
  ctx.translate(s.x, gy + 3);
  ctx.scale(s.dir * sc, sc);
  ctx.fillStyle = env.ink;
  ctx.strokeStyle = env.ink;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const bob = walking ? Math.abs(Math.sin(s.phase)) * 1.8 : Math.sin(t * 0.002) * 0.4;

  // legs
  ctx.lineWidth = 3.4;
  const stride = walking ? 7 : 1.5;
  for (const k of [0, Math.PI]) {
    const sw = Math.sin(s.phase + k) * stride;
    ctx.beginPath();
    ctx.moveTo(0, -17 - bob);
    ctx.lineTo(sw * 0.6, -8 - bob * 0.5);
    ctx.lineTo(sw, 0);
    ctx.stroke();
  }
  // staff
  ctx.lineWidth = 1.7;
  ctx.beginPath();
  ctx.moveTo(10, -30 - bob);
  ctx.lineTo(13 + Math.sin(s.phase) * 2, 0);
  ctx.stroke();

  // cloak (sways at the hem)
  const sway = walking ? Math.sin(s.phase * 1.0) * 3 : Math.sin(t * 0.0016) * 1.2;
  ctx.beginPath();
  ctx.moveTo(-5, -35 - bob);
  ctx.quadraticCurveTo(6, -37 - bob, 7, -31 - bob);
  ctx.quadraticCurveTo(10, -18, 9 + sway, -9);
  ctx.lineTo(-11 + sway, -8);
  ctx.quadraticCurveTo(-8, -22, -5, -35 - bob);
  ctx.closePath();
  ctx.fill();

  // hooded head, turns up to look at the sky when standing still
  ctx.save();
  ctx.translate(0.5, -39 - bob);
  ctx.rotate(-0.5 * s.look);
  ctx.beginPath();
  ctx.arc(0, 0, 5.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-3, -3);
  ctx.lineTo(-10, 2);
  ctx.lineTo(-3, 4);
  ctx.closePath();
  ctx.fill();
  // face slit with blue-within-blue eyes
  ctx.fillStyle = env.paper;
  ctx.fillRect(1.2, -2, 4.6, 2.2);
  ctx.fillStyle = '#2f7bd6';
  ctx.beginPath();
  ctx.arc(3.6, -0.9, 0.9, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  ctx.restore();

  // footprints in the sand while walking
  if (walking && Math.random() < 0.08) {
    ctx.save();
    ctx.globalAlpha = 0.35;
    ctx.fillStyle = env.ink;
    ctx.beginPath();
    ctx.ellipse(s.x - s.dir * 16, gy + 4, 2.4, 1, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

/* ------------------------------------------------------------------ */
/* 4. Desert hawk: circles in the sky, drawn toward the cursor */
/* ------------------------------------------------------------------ */
interface HawkState {
  a: number;
  x: number;
  y: number;
  h: number;
  bank: number;
}
function drawHawk(env: Env, s: HawkState) {
  const { ctx, W, H, t, dt } = env;
  s.a += 0.0105 * dt;
  const near = t - env.mouse.moved < 6000;
  const cx = lerp(W * 0.68, near ? env.mouse.x : W * 0.68, 0.4);
  const cy = lerp(H * 0.28, near ? env.mouse.y : H * 0.28, 0.35);
  const rx = W * 0.16;
  const ry = H * 0.11;
  const tx = cx + Math.cos(s.a) * rx;
  const ty = cy + Math.sin(s.a * 1.25) * ry;
  const px = s.x;
  const py = s.y;
  s.x = lerp(s.x, tx, 0.05);
  s.y = lerp(s.y, ty, 0.05);
  const vx = s.x - px;
  const vy = s.y - py;
  if (Math.hypot(vx, vy) > 0.05) {
    let d = Math.atan2(vy, vx) - s.h;
    while (d > Math.PI) d -= Math.PI * 2;
    while (d < -Math.PI) d += Math.PI * 2;
    s.bank = lerp(s.bank, clamp(d * 14, -1, 1), 0.1);
    s.h += d * 0.12;
  }

  ctx.save();
  ctx.translate(s.x, s.y);
  ctx.rotate(s.h);
  const sc = clamp(W / 1300, 0.8, 1.2) * 1.4;
  ctx.scale(sc, sc);
  ctx.fillStyle = env.ink;
  const flap = Math.sin(t * 0.0065) * 0.12;

  // wings seen from above, swept back; banking lengthens one and shortens the other
  for (const side of [-1, 1]) {
    const L = 40 * (1 + side * s.bank * 0.28) * (1 + flap * 0.4);
    ctx.beginPath();
    ctx.moveTo(6, side * 3);
    ctx.quadraticCurveTo(10, side * L * 0.55, -6, side * L);
    // finger feathers
    ctx.lineTo(-9, side * (L - 4));
    ctx.lineTo(-11, side * (L - 9));
    ctx.lineTo(-14, side * (L - 13));
    ctx.quadraticCurveTo(-20, side * L * 0.5, -12, side * 4);
    ctx.closePath();
    ctx.fill();
  }
  // tail fan
  ctx.beginPath();
  ctx.moveTo(-10, -3);
  ctx.lineTo(-27, -6);
  ctx.lineTo(-30, 0);
  ctx.lineTo(-27, 6);
  ctx.lineTo(-10, 3);
  ctx.closePath();
  ctx.fill();
  // body and head
  ctx.beginPath();
  ctx.ellipse(0, 0, 14, 4.8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(14, 0, 3.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = env.accent;
  ctx.beginPath();
  ctx.moveTo(17, -1.3);
  ctx.lineTo(22, 0.6);
  ctx.lineTo(17, 1.7);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

/* ------------------------------------------------------------------ */

export default function DoodleLayer() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mode, setMode] = useState<Mode>('ornithopter');
  const [ready, setReady] = useState(false);
  const modeRef = useRef<Mode>('ornithopter');
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY) as Mode | null;
    if (saved && OPTIONS.some((o) => o.value === saved)) {
      setMode(saved);
      modeRef.current = saved;
    }
    setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    setReady(true);
  }, []);

  useEffect(() => {
    modeRef.current = mode;
    if (ready) localStorage.setItem(STORAGE_KEY, mode);
  }, [mode, ready]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || reduced) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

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

    const mouse = { x: W * 0.6, y: H * 0.5, moved: -99999 };
    let lastScroll = window.scrollY;
    let scrollDir = 0;
    let scrollSpeed = 0;

    const states = {
      ornithopter: { x: W * 0.06, y: H * 0.2, dir: 1, tilt: 0 } as OrnState,
      mouse: { x: W * 0.3, y: H - 40, dir: 1, hop: 0, wander: 0 } as MouseState,
      fremen: { x: W * 0.04, dir: 1, phase: 0, look: 1 } as FremenState,
      hawk: { a: 0, x: W * 0.7, y: H * 0.3, h: 0, bank: 0 } as HawkState,
    };

    const onMove = (e: PointerEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.moved = performance.now();
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('resize', resize);

    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const m = modeRef.current;
      if (m === 'off' || document.hidden) {
        if (canvas.dataset.on === '1') {
          ctx.setTransform(1, 0, 0, 1, 0, 0);
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          canvas.dataset.on = '0';
        }
        last = now;
        return;
      }
      canvas.dataset.on = '1';
      const dt = Math.min(48, now - last) / 16.67;
      last = now;

      const y = window.scrollY;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const d = y - lastScroll;
      lastScroll = y;
      scrollDir = lerp(scrollDir, clamp(d / 12, -1, 1), 0.12);
      if (d === 0) scrollDir *= 0.96;
      scrollSpeed = lerp(scrollSpeed, Math.abs(d), 0.15);

      const dark = document.documentElement.classList.contains('dark');
      const env: Env = {
        ctx,
        W,
        H,
        t: now,
        dt,
        ink: dark ? '#f1e4cc' : '#2a1608',
        paper: dark ? '#1a1024' : '#f3e2b8',
        accent: dark ? '#ff9a3c' : '#8a2a06',
        mouse,
        scrollP: clamp(y / max, 0, 1),
        scrollDir,
        scrollSpeed,
        scrollY: y,
      };
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      ctx.globalAlpha = 0.92;
      if (m === 'ornithopter') drawOrnithopter(env, states.ornithopter);
      else if (m === 'mouse') drawMouse(env, states.mouse);
      else if (m === 'fremen') drawFremen(env, states.fremen);
      else if (m === 'hawk') drawHawk(env, states.hawk);
      ctx.globalAlpha = 1;
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', resize);
    };
  }, [reduced]);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[45] h-full w-full"
      />
      {ready && (
        <label className="border-border bg-background/85 text-foreground fixed bottom-16 left-4 z-[60] flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs shadow-sm backdrop-blur-md">
          <span className="font-narrow font-semibold tracking-widest uppercase">
            Doodle
          </span>
          <select
            value={mode}
            onChange={(e) => setMode(e.target.value as Mode)}
            className="bg-transparent text-xs font-medium outline-none"
            aria-label="Choose a doodle (review option)"
          >
            {OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </label>
      )}
    </>
  );
}
