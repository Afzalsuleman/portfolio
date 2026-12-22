import { about } from '@/config/About';
import React from 'react';

import Chapter from '../common/Chapter';

export default function About() {
  const [lead, ...more] = about.description.split('\n\n');

  return (
    <Chapter id="about" num="VI" label="About" title="A little about me">
      <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        <div>
          <p className="text-2xl leading-snug font-medium text-balance md:text-[1.9rem]">
            {lead}
          </p>
          <div className="text-muted-foreground mt-6 max-w-[62ch] space-y-4 text-lg leading-relaxed">
            {more.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <ul className="grid gap-3 self-start text-sm">
          {about.highlights.map((highlight) => (
            <li
              key={highlight}
              className="border-border bg-sheet text-muted-foreground border-l-brand border border-l-4 p-4 leading-relaxed"
            >
              {highlight}
            </li>
          ))}
        </ul>
      </div>
    </Chapter>
  );
}
