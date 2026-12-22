'use client';

import React, { useEffect, useState } from 'react';

export interface RailItem {
  id: string;
  num: string;
  label: string;
}

/** Fixed chapter index on wide screens; highlights the chapter in view. */
export default function ChapterRail({ items }: { items: RailItem[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: '-35% 0px -60% 0px' },
    );
    items.forEach((i) => {
      const el = document.getElementById(i.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav
      aria-label="Chapters"
      className="fixed top-1/2 left-5 z-40 hidden -translate-y-1/2 min-[1400px]:block"
    >
      <ol className="flex flex-col gap-4">
        {items.map((item) => {
          const on = active === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={on ? 'true' : undefined}
                className="group flex items-center gap-2"
              >
                <span
                  className={`font-wide w-6 text-xs font-semibold transition-colors ${
                    on ? 'text-brand' : 'text-muted-foreground'
                  }`}
                >
                  {item.num}
                </span>
                <span
                  className={`h-px transition-all ${
                    on ? 'bg-brand w-8' : 'bg-border group-hover:bg-foreground w-3'
                  }`}
                />
                <span
                  className={`font-narrow text-xs tracking-widest uppercase transition-opacity ${
                    on
                      ? 'text-brand opacity-100'
                      : 'text-muted-foreground opacity-0 group-hover:opacity-100'
                  }`}
                >
                  {item.label}
                </span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
