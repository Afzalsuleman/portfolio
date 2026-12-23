import { diagramCaptions } from '@/data/diagrams';
import fs from 'fs';
import path from 'path';
import React from 'react';

// Shows a pre-rendered Mermaid diagram (see scripts/render-diagrams.sh) ; fits the
// column, and only very wide diagrams scroll sideways.
// Light and dark variants swap with the site theme. Static files: no client JS.
function naturalSize(id: string): { w: number; h: number } | null {
  try {
    const svg = fs.readFileSync(
      path.join(process.cwd(), 'public', 'diagrams', `${id}-dark.svg`),
      'utf8',
    );
    const m = svg.match(/viewBox="[-\d.]+ [-\d.]+ ([\d.]+) ([\d.]+)"/);
    return m ? { w: Math.round(Number(m[1])), h: Math.round(Number(m[2])) } : null;
  } catch {
    return null;
  }
}

export function Diagram({ id }: { id: string }) {
  const caption = diagramCaptions[id];
  if (!caption) return null;
  const size = naturalSize(id);
  const dims = size ? { width: size.w, height: size.h } : {};
  const wide = size ? size.w > 1600 : false; // only very wide diagrams scroll; the rest fit the column

  return (
    <figure className="sheet not-prose my-8 w-[min(56rem,calc(100vw-2rem))] p-4">
      <div
        className="focus-visible:outline-ring overflow-x-auto"
        tabIndex={0}
        role="region"
        aria-label="Diagram, scrolls sideways on small screens"
      >
        <div className={wide ? 'mx-auto w-max min-w-full' : 'mx-auto'}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`/diagrams/${id}-light.svg`}
            alt={caption}
            {...dims}
            className={`mx-auto block dark:hidden ${wide ? 'max-w-none' : 'h-auto max-w-none min-w-[720px] md:max-w-full md:min-w-0'}`}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`/diagrams/${id}-dark.svg`}
            alt={caption}
            {...dims}
            className={`mx-auto hidden dark:block ${wide ? 'max-w-none' : 'h-auto max-w-none min-w-[720px] md:max-w-full md:min-w-0'}`}
          />
        </div>
      </div>
      <figcaption className="font-narrow text-muted-foreground mt-3 text-sm">
        {caption}
        {wide && <span> Scroll sideways to see the full diagram.</span>}
        {!wide && <span className="md:hidden"> Swipe sideways to see it all.</span>}
      </figcaption>
    </figure>
  );
}
