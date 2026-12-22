import { philosophy } from '@/config/Philosophy';
import React from 'react';

import Chapter from '../common/Chapter';

export default function Philosophy() {
  return (
    <Chapter
      id="notes"
      num="V"
      label="General notes"
      title="Principles that apply to everything I build"
    >
      <ol className="grid gap-10 md:grid-cols-3 md:gap-8">
        {philosophy.map((principle, index) => (
          <li key={principle.title} className="border-border border-t pt-6">
            <span className="font-wide text-outline block text-6xl leading-none font-semibold">
              {String(index + 1).padStart(2, '0')}
            </span>
            <h3 className="font-wide mt-6 text-xl leading-snug font-semibold tracking-tight">
              {principle.title}
            </h3>
            <p className="text-muted-foreground mt-2 leading-relaxed">
              {principle.description}
            </p>
          </li>
        ))}
      </ol>
    </Chapter>
  );
}
