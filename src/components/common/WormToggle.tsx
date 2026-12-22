'use client';

import React, { useEffect, useState } from 'react';

/** Navbar switch for the sandworm doodle. Hidden on touch devices. */
export default function WormToggle() {
  const [on, setOn] = useState(true);

  useEffect(() => {
    setOn(localStorage.getItem('sandworm') !== 'off');
  }, []);

  const toggle = () => {
    const next = !on;
    setOn(next);
    localStorage.setItem('sandworm', next ? 'on' : 'off');
    window.dispatchEvent(new Event('sandworm-toggle'));
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={on}
      aria-label={on ? 'Hide the sandworm' : 'Show the sandworm'}
      title={on ? 'Hide the sandworm' : 'Show the sandworm'}
      className="worm-toggle text-muted-foreground hover:text-foreground inline-flex size-8 items-center justify-center transition-colors"
    >
      <svg
        viewBox="0 0 24 24"
        width="20"
        height="20"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        opacity={on ? 1 : 0.45}
      >
        <path d="M3 17c3-6 5 2 8-3s4-7 7-6" />
        <circle cx="19" cy="8" r="2.6" />
        <path d="M19 6.6v2.8M17.6 8h2.8" />
      </svg>
    </button>
  );
}
