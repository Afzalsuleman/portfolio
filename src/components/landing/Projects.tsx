import { projects } from '@/config/Projects';
import { Link } from 'next-view-transitions';
import React from 'react';

import Chapter from '../common/Chapter';

export default function Projects() {
  const featured = projects
    .filter((p) => p.details && !p.earlier && !p.hideOnHome)
    .slice(0, 3);

  return (
    <Chapter
      id="work"
      num="II"
      label="Selected work"
      title="Systems I have shipped"
      description="Client work is described at a high level to respect confidentiality. Each one opens as a case study."
    >
      <ol className="border-border border-t">
        {featured.map((p, i) => (
          <li key={p.title} className="border-border border-b">
            <Link
              href={p.projectDetailsPageSlug}
              className="group hover:bg-brand-muted -mx-4 grid gap-4 px-4 py-8 transition-colors md:grid-cols-[4rem_1.25fr_1fr_2rem] md:gap-8 md:py-10"
            >
              <span className="font-wide text-muted-foreground pt-1 text-sm font-semibold">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div>
                {p.category && (
                  <p className="font-narrow text-brand text-xs font-semibold tracking-widest uppercase">
                    {p.category}
                  </p>
                )}
                <h3 className="font-wide mt-2 text-2xl leading-tight font-semibold tracking-tight text-balance md:text-[2rem]">
                  {p.title}
                </h3>
                {p.metric && (
                  <p className="text-brand mt-3 text-sm font-semibold">
                    {p.metric}
                  </p>
                )}
              </div>
              <div>
                <p className="text-muted-foreground text-[0.95rem] leading-relaxed">
                  {p.description}
                </p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {p.technologies.map((t) => (
                    <li
                      key={t}
                      className="border-border text-muted-foreground border px-2 py-0.5 text-xs"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <span
                aria-hidden="true"
                className="text-brand hidden text-2xl transition-transform group-hover:translate-x-1 md:block"
              >
                →
              </span>
            </Link>
          </li>
        ))}
      </ol>
      <Link
        href="/projects"
        className="link-ink mt-8 inline-block text-sm font-medium"
      >
        All projects
      </Link>
    </Chapter>
  );
}
