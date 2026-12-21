'use client';

import { useState } from 'react';

/** Card thumbnail that falls back to a branded panel if the image cannot load. */
export function MediumThumb({ src, title }: { src: string; title: string }) {
  const [failed, setFailed] = useState(!src);

  if (failed) {
    return (
      <div
        aria-hidden
        className="from-brand/35 to-brand/10 flex h-full w-full items-center justify-center bg-gradient-to-br"
      >
        <span className="font-wide text-brand text-7xl font-semibold opacity-40 select-none">
          {title.trim().charAt(0).toUpperCase()}
        </span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt=""
      loading="lazy"
      onError={() => setFailed(true)}
      className="h-full w-full object-cover"
    />
  );
}
