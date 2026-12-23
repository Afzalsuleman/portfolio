'use client';

import React, { useEffect, useRef, useState } from 'react';

// Where the count starts, as a share of the target: never a misleading zero.
const START = 0.6;

/** Shows `value`, and replays the last stretch of the count when it scrolls into view. */
export default function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const match = value.match(/\d+(\.\d+)?/);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || !match) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const target = parseFloat(match[0]);
    const decimals = match[1] ? match[1].length - 1 : 0;
    const prefix = value.slice(0, match.index);
    const suffix = value.slice((match.index ?? 0) + match[0].length);
    const render = (n: number) =>
      setShown(`${prefix}${n.toFixed(decimals)}${suffix}`);

    let raf = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const t0 = performance.now();
        const run = (now: number) => {
          const k = Math.min(1, (now - t0) / 1400);
          render(target * (START + (1 - START) * (1 - Math.pow(1 - k, 3))));
          if (k < 1) raf = requestAnimationFrame(run);
          else setShown(value);
        };
        raf = requestAnimationFrame(run);
      },
      { threshold: 0.6 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return (
    <span ref={ref} aria-label={value}>
      <span aria-hidden="true">{shown}</span>
    </span>
  );
}
