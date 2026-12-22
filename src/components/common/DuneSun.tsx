'use client';

import React, { useEffect, useRef, useState } from 'react';

const RAYS = 28;

/**
 * Light-mode sun. It is decorative and never intercepts the pointer: the page
 * listens for the cursor globally. The closer the cursor, the brighter the
 * glow and the longer the rays (--near, eased in rAF). The sun leans a little
 * toward the cursor, and a click or tap near it sends out a shock ring.
 */
export default function DuneSun() {
  const root = useRef<HTMLDivElement>(null);
  const [bursts, setBursts] = useState<number[]>([]);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let raf = 0;
    let near = 0;
    let px = 0;
    let py = 0;
    let targetNear = 0;
    let targetX = 0;
    let targetY = 0;

    const centre = () => {
      const r = el.getBoundingClientRect();
      return [r.left + r.width / 2, r.top + r.height / 2];
    };

    const tick = () => {
      near += (targetNear - near) * 0.1;
      px += (targetX - px) * 0.08;
      py += (targetY - py) * 0.08;
      el.style.setProperty('--near', near.toFixed(3));
      el.style.setProperty('--px', px.toFixed(3));
      el.style.setProperty('--py', py.toFixed(3));
      const settled =
        Math.abs(targetNear - near) < 0.003 &&
        Math.abs(targetX - px) < 0.003 &&
        Math.abs(targetY - py) < 0.003;
      raf = settled ? 0 : requestAnimationFrame(tick);
    };
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      const [cx, cy] = centre();
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      targetNear = Math.max(0, 1 - Math.hypot(dx, dy) / 460);
      targetX = Math.max(-1, Math.min(1, dx / 500));
      targetY = Math.max(-1, Math.min(1, dy / 500));
      wake();
    };
    const onLeave = () => {
      targetNear = 0;
      targetX = 0;
      targetY = 0;
      wake();
    };
    const onDown = (e: PointerEvent) => {
      const [cx, cy] = centre();
      if (Math.hypot(e.clientX - cx, e.clientY - cy) > 170) return;
      const id = Date.now();
      targetNear = 1;
      wake();
      setBursts((b) => [...b.slice(-3), id]);
      window.setTimeout(() => {
        setBursts((b) => b.filter((x) => x !== id));
        targetNear = 0;
        wake();
      }, 1400);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  const long = Array.from({ length: RAYS }, (_, i) => i);

  return (
    <div ref={root} aria-hidden="true" className="dune-sun">
      <div className="sun-glow" />
      <svg className="sun-rays sun-rays-a" viewBox="-200 -200 400 400">
        {long.map((i) => (
          <line
            key={i}
            x1="0"
            y1={-(i % 2 ? 78 : 74)}
            x2="0"
            y2={-(i % 2 ? 118 : 168)}
            transform={`rotate(${(360 / RAYS) * i})`}
          />
        ))}
      </svg>
      <svg className="sun-rays sun-rays-b" viewBox="-200 -200 400 400">
        {long.map((i) => (
          <line
            key={i}
            x1="0"
            y1="-68"
            x2="0"
            y2={-(i % 3 ? 92 : 110)}
            transform={`rotate(${(360 / RAYS) * i + 6})`}
          />
        ))}
      </svg>
      <div className="sun-core" />
      {bursts.map((id) => (
        <span key={id} className="sun-burst" />
      ))}
    </div>
  );
}
