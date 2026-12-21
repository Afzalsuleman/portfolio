'use client';

import { useEffect, useState } from 'react';

import BackgroundCanvas from './BackgroundCanvas';

type Variant = 'network' | 'aurora';

// Live network on capable desktops; the lighter, CSS-only aurora on phones,
// low-power devices, data-saver mode and for visitors who prefer less motion.
function pickVariant(): Variant {
  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };
  const small = window.matchMedia('(max-width: 767px)').matches;
  const touch = window.matchMedia('(pointer: coarse)').matches;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fewCores = (nav.hardwareConcurrency ?? 8) <= 4;
  const lowMemory = (nav.deviceMemory ?? 8) <= 4;
  const saveData = nav.connection?.saveData === true;
  return small || touch || reduced || fewCores || lowMemory || saveData
    ? 'aurora'
    : 'network';
}

/** Chooses and applies the page background (see globals.css for the styles). */
export default function BackgroundManager() {
  const [variant, setVariant] = useState<Variant | null>(null);

  useEffect(() => {
    const v = pickVariant();
    document.documentElement.dataset.bg = v;
    setVariant(v);
  }, []);

  return variant === 'network' ? <BackgroundCanvas /> : null;
}
