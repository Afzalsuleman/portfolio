'use client';

import { useEffect, useState } from 'react';

import BackgroundCanvas from './BackgroundCanvas';

// Review aid: cycle through page backgrounds. The choice is kept in localStorage
// and applied as <html data-bg="...">; the styles live in globals.css.
const VARIANTS = [
  { id: 'network', label: 'Live network' },
  { id: 'rain', label: 'Code rain' },
  { id: 'grid', label: 'Drafting grid' },
  { id: 'aurora', label: 'Aurora' },
  { id: 'spotlight', label: 'Spotlight' },
] as const;

export default function BackgroundSwitcher() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const saved =
      new URLSearchParams(window.location.search).get('bg') ??
      localStorage.getItem('bg');
    const i = VARIANTS.findIndex((v) => v.id === saved);
    if (i >= 0) setIndex(i);
  }, []);

  useEffect(() => {
    const id = VARIANTS[index].id;
    document.documentElement.dataset.bg = id;
    localStorage.setItem('bg', id);
    if (id !== 'spotlight') return;
    const move = (e: MouseEvent) => {
      document.documentElement.style.setProperty('--mx', `${e.clientX}px`);
      document.documentElement.style.setProperty('--my', `${e.clientY}px`);
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, [index]);

  const id = VARIANTS[index].id;

  return (
    <>
      {(id === 'network' || id === 'rain') && <BackgroundCanvas effect={id} />}
      <button
        type="button"
        onClick={() => setIndex((index + 1) % VARIANTS.length)}
        className="border-border bg-background/80 text-muted-foreground hover:text-foreground fixed bottom-4 left-16 z-50 border px-3 py-1.5 text-xs backdrop-blur"
        aria-label="Change background style"
      >
        Background: {VARIANTS[index].label}
      </button>
    </>
  );
}
