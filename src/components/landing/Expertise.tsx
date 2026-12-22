import { expertise } from '@/config/Expertise';
import React from 'react';

import Chapter from '../common/Chapter';

// Bento spans on a 6-column grid; cycles if more pillars are added.
const spans = [
  'md:col-span-4',
  'md:col-span-2',
  'md:col-span-2',
  'md:col-span-4',
  'md:col-span-3',
  'md:col-span-3',
];

export default function Expertise() {
  return (
    <Chapter
      id="focus"
      num="III"
      label="What I work on"
      title="From the workflow to the infrastructure"
      description="I own systems end to end, from the product workflow and data model to the infrastructure and the AI layer on top."
    >
      <div className="grid gap-3 md:grid-cols-6">
        {expertise.map((pillar, i) => (
          <div
            key={pillar.title}
            className={`border-border p-6 md:p-7 ${spans[i % spans.length]} border ${
              i === 0 ? 'bg-brand-muted' : 'bg-sheet'
            }`}
          >
            <span className="font-wide text-brand text-xs font-semibold">
              {String(i + 1).padStart(2, '0')}
            </span>
            <h3 className="font-wide mt-3 text-xl leading-snug font-semibold tracking-tight">
              {pillar.title}
            </h3>
            <p className="text-muted-foreground mt-2 max-w-[56ch] text-[0.95rem] leading-relaxed">
              {pillar.description}
            </p>
          </div>
        ))}
      </div>
    </Chapter>
  );
}
