import { about } from '@/config/About';
import React from 'react';

import Section from '../common/Section';

export default function About() {
  return (
    <Section id="about" heading="About">
      <div className="grid gap-10 lg:grid-cols-[1fr_16rem]">
        <div className="max-w-[62ch] space-y-4 text-lg leading-relaxed">
          {about.description.split('\n\n').map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <ul className="text-muted-foreground flex flex-col gap-3 text-sm">
          {about.highlights.map((highlight) => (
            <li key={highlight} className="border-construct border-l-2 pl-3">
              {highlight}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
