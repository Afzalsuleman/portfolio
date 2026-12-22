import React from 'react';

import Container from './Container';
import Reveal from './Reveal';

interface ChapterProps {
  id: string;
  num: string;
  label: string;
  title: string;
  description?: string;
  children: React.ReactNode;
}

/** A home-page chapter: numbered rule, a large title, then full-width content. */
export default function Chapter({
  id,
  num,
  label,
  title,
  description,
  children,
}: ChapterProps) {
  return (
    <Container className="mt-28 max-w-6xl md:mt-40">
      <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-24">
        <Reveal>
        <div className="flex items-center gap-4">
          <span className="font-wide text-brand text-sm font-semibold">
            {num}
          </span>
          <span className="bg-border h-px flex-1" />
          <span className="font-narrow text-muted-foreground text-xs font-semibold tracking-widest uppercase">
            {label}
          </span>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-[1.25fr_1fr] md:items-end md:gap-12">
          <h2
            id={`${id}-heading`}
            className="font-wide text-[clamp(1.9rem,4.2vw,3rem)] leading-[1.03] font-semibold tracking-tight text-balance"
          >
            {title}
          </h2>
          {description && (
            <p className="text-muted-foreground max-w-[52ch] leading-relaxed">
              {description}
            </p>
          )}
        </div>
        </Reveal>
        <Reveal delay={120}>
          <div className="mt-10 md:mt-12">{children}</div>
        </Reveal>
      </section>
    </Container>
  );
}
