'use client';

import React, { useEffect, useRef } from 'react';

/**
 * Two decorative Dune silhouettes on one fixed canvas (pointer-events none):
 *  - a Fremen in a stillsuit who walks the dune crest as you scroll, and
 *  - a desert hawk that circles the sky, drawn toward the cursor.
 * When the Fremen stands still he turns to watch the hawk.
 * Off for reduced motion.
 */

interface Env {
  ctx: CanvasRenderingContext2D;
  W: number;
  H: number;
  t: number;
  dt: number;
  ink: string;
  paper: string;
  accent: string;
  tube: string;
  mouse: { x: number; y: number; moved: number };
  scrollP: number;
  /** 0.2..1: figures dim when the cursor is close, so they never hide what is being read */
  fade: number;
}

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (n: number, a: number, b: number) => Math.max(a, Math.min(b, n));

/* ------------------------------------------------------------------ */
/* Dune crest: the mid dune of the backdrop (viewBox 1440x400) as cubic segments */
/* ------------------------------------------------------------------ */
const DUNE: Array<
  [number, number, number, number, number, number, number, number]
> = [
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
      const bx =
        u * u * u * x0 + 3 * u * u * m * x1 + 3 * u * m * m * x2 + m * m * m * x3;
      if (bx < x) lo = m;
      else hi = m;
    }
    const m = (lo + hi) / 2;
    const u = 1 - m;
    return (
      u * u * u * y0 + 3 * u * u * m * y1 + 3 * u * m * m * y2 + m * m * m * y3
    );
  }
  return 280;
}

/* ------------------------------------------------------------------ */
/* Desert hawk */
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
  const tx = cx + Math.cos(s.a) * W * 0.16;
  const ty = cy + Math.sin(s.a * 1.25) * H * 0.11;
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
  const sc = clamp(W / 1300, 0.8, 1.2) * 1.75;
  ctx.scale(sc, sc);
  ctx.shadowColor = env.paper;
  ctx.shadowBlur = 3;
  ctx.fillStyle = env.ink;
  const flap = Math.sin(t * 0.0065) * 0.12;

  // ---- tail: five feathers in a fan, with two pale bars
  ctx.beginPath();
  ctx.moveTo(-11, -3.2);
  ctx.lineTo(-29, -7);
  ctx.lineTo(-32, -3.2);
  ctx.lineTo(-33, 0);
  ctx.lineTo(-32, 3.2);
  ctx.lineTo(-29, 7);
  ctx.lineTo(-11, 3.2);
  ctx.closePath();
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = env.paper;
  ctx.globalAlpha = 0.4 * env.fade;
  ctx.lineWidth = 0.8;
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.moveTo(-11, i * 1.2);
    ctx.lineTo(-31, i * 3.1);
    ctx.stroke();
  }
  ctx.lineWidth = 1.6;
  for (const bx of [-19, -25]) {
    ctx.beginPath();
    ctx.moveTo(bx, -((-bx - 8) * 0.34 + 2));
    ctx.lineTo(bx, (-bx - 8) * 0.34 + 2);
    ctx.stroke();
  }
  ctx.globalAlpha = env.fade;

  // ---- wings, seen from above: swept back, scalloped trailing edge, splayed primaries
  for (const side of [-1, 1]) {
    const L = 42 * (1 + side * s.bank * 0.17) * (1 + flap * 0.4);
    const leX = (u: number) => 6 - 15 * Math.pow(u / L, 1.35);
    const chord = (u: number) => 19 * (1 - 0.5 * (u / L));
    const teX = (u: number) =>
      leX(u) - chord(u) - 1.3 * Math.abs(Math.sin(u * 0.85 + side));
    const N = 22;

    ctx.shadowColor = env.paper;
    ctx.shadowBlur = 3;
    ctx.fillStyle = env.ink;
    ctx.beginPath();
    ctx.moveTo(leX(0), side * 3);
    for (let i = 1; i <= N; i++) {
      const u = (i / N) * L * 0.9;
      ctx.lineTo(leX(u), side * (3 + u));
    }
    for (let i = N; i >= 0; i--) {
      const u = (i / N) * L * 0.9;
      ctx.lineTo(teX(u), side * (3 + u));
    }
    ctx.closePath();
    ctx.fill();
    ctx.shadowBlur = 0;

    // primaries: five separate finger feathers that fan out at the tip
    for (let k = 0; k < 5; k++) {
      const u = L * (0.62 + 0.075 * k);
      const baseX = leX(u) - chord(u) * (0.2 + 0.1 * k);
      const spread = (k - 2) * 0.1 + flap * 0.6;
      const len = 13 + (k === 2 ? 3 : 0) - k * 0.6;
      ctx.save();
      ctx.translate(baseX, side * (3 + u));
      ctx.rotate(Math.PI + side * (0.42 + spread));
      ctx.beginPath();
      ctx.moveTo(0, -1.4);
      ctx.quadraticCurveTo(len * 0.6, -2.2, len, 0);
      ctx.quadraticCurveTo(len * 0.6, 2.2, 0, 1.4);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // pale leading-edge band (coverts) and the feather lines on the secondaries
    ctx.strokeStyle = env.paper;
    ctx.globalAlpha = 0.3 * env.fade;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    for (let i = 2; i <= N; i++) {
      const u = (i / N) * L * 0.78;
      const x = leX(u) - 3.4;
      if (i === 2) ctx.moveTo(x, side * (3 + u));
      else ctx.lineTo(x, side * (3 + u));
    }
    ctx.stroke();
    ctx.lineWidth = 0.8;
    ctx.globalAlpha = 0.28 * env.fade;
    for (let i = 2; i < 9; i++) {
      const u = (i / 10) * L * 0.8;
      ctx.beginPath();
      ctx.moveTo(leX(u) - 6, side * (3 + u));
      ctx.lineTo(teX(u) + 0.5, side * (3 + u));
      ctx.stroke();
    }
    ctx.globalAlpha = env.fade;
  }

  // ---- body, head, hooked beak, eye
  ctx.fillStyle = env.ink;
  ctx.shadowColor = env.paper;
  ctx.shadowBlur = 3;
  ctx.beginPath();
  ctx.ellipse(0, 0, 14.5, 5.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(14.5, 0, 3.9, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.fillStyle = env.accent;
  ctx.beginPath();
  ctx.moveTo(17.6, -1.6);
  ctx.quadraticCurveTo(23, -1, 23.2, 2.2);
  ctx.quadraticCurveTo(21, 0.6, 17.6, 1.8);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = env.paper;
  ctx.beginPath();
  ctx.arc(15.6, -1.5, 0.9, 0, Math.PI * 2);
  ctx.arc(15.6, 1.5, 0.9, 0, Math.PI * 2);
  ctx.fill();
  // pale chest streaks
  ctx.strokeStyle = env.paper;
  ctx.globalAlpha = 0.3 * env.fade;
  ctx.lineWidth = 0.9;
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.moveTo(8, i * 1.3);
    ctx.lineTo(-6, i * 1.9);
    ctx.stroke();
  }
  ctx.globalAlpha = env.fade;
  ctx.restore();
}

/* ------------------------------------------------------------------ */
/* Fremen in a stillsuit */
/* ------------------------------------------------------------------ */
interface FremenState {
  x: number;
  dir: number;
  phase: number;
  look: number;
  headTilt: number;
  cy: number;
}

function drawFremen(env: Env, s: FremenState, hawk: HawkState) {
  const { ctx, W, H, t } = env;
  const targetX = lerp(0.04, 0.93, env.scrollP) * W;
  const prev = s.x;
  s.x = lerp(s.x, targetX, 0.06);
  const vx = s.x - prev;
  const walking = Math.abs(vx) > 0.15;
  if (walking) s.dir = vx > 0 ? 1 : -1;
  // Fremen walk without rhythm, so the worms do not notice: an irregular stride
  if (walking) s.phase += Math.abs(vx) * 0.09 * (1 + 0.45 * Math.sin(t * 0.0037));
  s.look = lerp(s.look, walking ? 0 : 1, 0.05);

  const dune = H * 0.28;
  const gy = H - dune + (duneY((s.x / W) * 1440) / 400) * dune;
  const sc = clamp(W / 1300, 0.85, 1.3) * 2.35;
  s.cy = gy - 22 * sc;

  // when standing still he turns to watch the hawk
  if (!walking && s.look > 0.6) s.dir = hawk.x >= s.x ? 1 : -1;
  const headY = gy - 44 * sc;
  const toHawkY = clamp((headY - hawk.y) / H, -0.2, 1);
  const wantTilt = s.look * clamp(toHawkY * 1.1, 0.05, 0.38);
  s.headTilt = lerp(s.headTilt, wantTilt, 0.06);

  ctx.save();
  ctx.translate(s.x, gy + 3);
  ctx.scale(s.dir * sc, sc);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.shadowColor = env.paper;
  ctx.shadowBlur = 3;
  ctx.fillStyle = env.ink;
  ctx.strokeStyle = env.ink;
  const bob = walking ? Math.abs(Math.sin(s.phase)) * 1.6 : Math.sin(t * 0.002) * 0.35;
  const stride = walking ? 6.5 : 3;

  // ---- walking staff (behind the body)
  ctx.lineWidth = 1.6;
  const staffSway = Math.sin(s.phase) * 2;
  ctx.beginPath();
  ctx.moveTo(9.5, -29 - bob);
  ctx.lineTo(12.5 + staffSway, 0);
  ctx.stroke();

  // ---- stillsuit leggings and boots
  ctx.lineWidth = 3.8;
  for (const k of [Math.PI, 0]) {
    const sw = Math.sin(s.phase + k + 1.1) * stride;
    ctx.beginPath();
    ctx.moveTo(0, -17 - bob);
    ctx.lineTo(sw * 0.55, -8.5 - bob * 0.5);
    ctx.lineTo(sw, -2);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(sw + 1.6, -1.2, 3.6, 1.9, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // ---- stillsuit torso (a shade lighter than the cloak so the two read apart)
  ctx.globalAlpha = 0.72 * env.fade;
  ctx.beginPath();
  ctx.moveTo(-4.4, -33 - bob);
  ctx.quadraticCurveTo(0, -35 - bob, 4.6, -33 - bob);
  ctx.lineTo(4, -16 - bob);
  ctx.lineTo(-4, -16 - bob);
  ctx.closePath();
  ctx.fill();
  ctx.globalAlpha = env.fade;

  // ---- cloak (burnous): hangs from the shoulders, hem sways, back catches the wind
  const sway = walking ? Math.sin(s.phase) * 3 : Math.sin(t * 0.0016) * 1.2;
  const wind = Math.sin(t * 0.0042) * 1.4 + (walking ? 2.4 : 0);
  ctx.beginPath();
  ctx.moveTo(-6, -34.5 - bob);
  ctx.quadraticCurveTo(0, -37 - bob, 5.5, -34 - bob);
  ctx.quadraticCurveTo(8.5, -24, 8 + sway * 0.6, -10);
  ctx.lineTo(5 + sway * 0.4, -9);
  ctx.quadraticCurveTo(2, -20, -1, -30 - bob); // opening at the front
  ctx.quadraticCurveTo(-9, -26, -13 - wind, -9 + sway * 0.4);
  ctx.lineTo(-15 - wind, -8.4);
  ctx.quadraticCurveTo(-9, -22, -6, -34.5 - bob);
  ctx.closePath();
  ctx.fill();
  // folds
  ctx.shadowBlur = 0;
  ctx.strokeStyle = env.paper;
  ctx.globalAlpha = 0.26 * env.fade;
  ctx.lineWidth = 0.9;
  for (const fx of [-9, -5.5, -2]) {
    ctx.beginPath();
    ctx.moveTo(fx * 0.5 - 2, -30 - bob);
    ctx.quadraticCurveTo(fx - 3, -20, fx - 2 - wind * 0.4 + sway * 0.3, -9.4);
    ctx.stroke();
  }
  ctx.globalAlpha = env.fade;

  // ---- belt, pouches and crysknife
  ctx.strokeStyle = env.tube;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-5, -17.5 - bob);
  ctx.lineTo(6.5, -17.5 - bob);
  ctx.stroke();
  ctx.fillStyle = env.paper;
  ctx.globalAlpha = 0.5 * env.fade;
  ctx.fillRect(-4.6, -17 - bob, 2.6, 3);
  ctx.fillRect(-0.8, -17 - bob, 2.2, 2.6);
  ctx.globalAlpha = env.fade;
  // crysknife: a milky blade with a dark hilt
  ctx.save();
  ctx.translate(5.8, -17 - bob);
  ctx.rotate(0.55);
  ctx.fillStyle = env.paper;
  ctx.beginPath();
  ctx.moveTo(-0.9, 1);
  ctx.lineTo(0.9, 1);
  ctx.lineTo(0, 8.2);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = env.tube;
  ctx.fillRect(-1.3, -1.4, 2.6, 2.4);
  ctx.restore();

  // ---- hand on the staff
  ctx.fillStyle = env.ink;
  ctx.beginPath();
  ctx.arc(10.2, -26.5 - bob, 1.7, 0, Math.PI * 2);
  ctx.fill();

  // ---- head: hood, face cloth, eyes, and the two nose tubes into the collar
  ctx.save();
  ctx.translate(0.5, -39.5 - bob);
  ctx.rotate(-s.headTilt);
  ctx.shadowColor = env.paper;
  ctx.shadowBlur = 3;
  ctx.fillStyle = env.ink;
  // hood with a point at the back
  ctx.beginPath();
  ctx.arc(0, 0, 5.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-3, -4.2);
  ctx.lineTo(-11, 1.2);
  ctx.lineTo(-3.6, 4.6);
  ctx.closePath();
  ctx.fill();
  ctx.shadowBlur = 0;
  // small nose
  ctx.beginPath();
  ctx.moveTo(5, -1.4);
  ctx.lineTo(7.1, 0.5);
  ctx.lineTo(5, 1.8);
  ctx.closePath();
  ctx.fill();
  // the eye band: blue-within-blue, with a spark
  ctx.fillStyle = env.paper;
  ctx.globalAlpha = 0.9 * env.fade;
  ctx.fillRect(1.1, -2.6, 4.7, 2.5);
  ctx.globalAlpha = env.fade;
  ctx.fillStyle = '#1f64c8';
  ctx.fillRect(2.1, -2.2, 3.4, 1.7);
  ctx.fillStyle = '#9cc8ff';
  ctx.fillRect(4.4, -2.1, 0.8, 0.7);
  // nose tubes: two thin pipes from the nostrils down into the suit collar
  ctx.restore();

  ctx.save();
  ctx.translate(0.5, -39.5 - bob);
  ctx.rotate(-s.headTilt);
  ctx.strokeStyle = env.tube;
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(5.3, 0.8);
  ctx.bezierCurveTo(5.4, 4, 2.6, 5.6, 1.5, 8.6);
  ctx.moveTo(4.8, 1.6);
  ctx.bezierCurveTo(4.0, 4.6, 0.8, 5.8, -0.5, 8.8);
  ctx.stroke();
  ctx.restore();
  // collar clips where the tubes enter
  ctx.fillStyle = env.tube;
  ctx.fillRect(1.6, -31.2 - bob, 1.6, 1.4);
  ctx.fillRect(-1.2, -31 - bob, 1.6, 1.4);
  ctx.restore();

  // footprints in the sand while walking
  if (walking && Math.random() < 0.08) {
    ctx.save();
    ctx.globalAlpha = 0.35 * env.fade;
    ctx.fillStyle = env.ink;
    ctx.beginPath();
    ctx.ellipse(s.x - s.dir * 18, gy + 4, 2.6, 1, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

/* ------------------------------------------------------------------ */

export default function DoodleLayer() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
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
    const hawk: HawkState = { a: 0, x: W * 0.7, y: H * 0.3, h: 0, bank: 0 };
    const fremen: FremenState = {
      x: W * 0.04,
      dir: 1,
      phase: 0,
      look: 1,
      headTilt: 0,
      cy: H * 0.9,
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
      if (document.hidden) {
        last = now;
        return;
      }
      const dt = Math.min(48, now - last) / 16.67;
      last = now;
      const max = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      const dark = document.documentElement.classList.contains('dark');
      const env: Env = {
        ctx,
        W,
        H,
        t: now,
        dt,
        ink: dark ? '#f1e4cc' : '#2a1608',
        paper: dark ? '#1a1024' : '#f3e2b8',
        accent: dark ? '#ff9a3c' : '#a8420c',
        tube: dark ? '#ff9a3c' : '#e0a030',
        mouse,
        scrollP: clamp(window.scrollY / max, 0, 1),
        fade: 1,
      };
      const recent = now - mouse.moved < 8000;
      const fadeFor = (x: number, y: number) =>
        recent
          ? clamp((Math.hypot(mouse.x - x, mouse.y - y) - 55) / 120, 0.2, 1)
          : 1;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      env.fade = 0.94 * fadeFor(hawk.x, hawk.y);
      ctx.globalAlpha = env.fade;
      drawHawk(env, hawk);
      env.fade = 0.94 * fadeFor(fremen.x, fremen.cy);
      ctx.globalAlpha = env.fade;
      drawFremen(env, fremen, hawk);
      ctx.globalAlpha = 1;
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[45] h-full w-full"
    />
  );
}
