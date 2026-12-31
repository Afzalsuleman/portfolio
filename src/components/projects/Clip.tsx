import React from 'react';

/** A short, silent screen recording from public/projects. Plays on request only. */
export function Clip({
  src,
  caption,
  width = 1290,
  height = 840,
}: {
  /** Path without extension: `<src>.mp4` and the poster `<src>.jpg` must exist. */
  src: string;
  caption: string;
  width?: number;
  height?: number;
}) {
  return (
    <figure className="sheet not-prose my-8 p-4">
      <video
        src={`${src}.mp4`}
        poster={`${src}.jpg`}
        width={width}
        height={height}
        controls
        muted
        loop
        playsInline
        preload="none"
        aria-label={caption}
        className="h-auto w-full"
      />
      <figcaption className="font-narrow text-muted-foreground mt-3 text-sm">
        {caption}
      </figcaption>
    </figure>
  );
}
