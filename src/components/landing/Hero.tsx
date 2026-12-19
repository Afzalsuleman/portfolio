import { heroConfig, outcomesConfig } from '@/config/Hero';
import { Link } from 'next-view-transitions';
import React from 'react';

import Container from '../common/Container';
import { Button } from '../ui/button';
import WorkflowSchematic from './WorkflowSchematic';

export default function Hero() {
  const { name, kicker, role, headline, subheadline, buttons, skills } =
    heroConfig;

  return (
    <Container className="max-w-5xl pt-12 md:pt-20">
      <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-12">
        {/* Left: introduction + stack */}
        <div>
          <p className="font-narrow text-brand text-sm font-semibold tracking-wide uppercase">
            {kicker}
          </p>
          <h1 className="font-wide mt-3 text-[clamp(2.6rem,6vw,4.6rem)] leading-[1.02] font-semibold tracking-[-0.025em] text-balance">
            {name}
          </h1>
          <p className="font-wide mt-3 text-lg font-medium sm:text-xl">{role}</p>

          <p className="mt-6 max-w-[52ch] text-xl leading-snug font-semibold">
            {headline}
          </p>
          <p className="text-muted-foreground mt-3 max-w-[58ch] leading-relaxed">
            {subheadline}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {buttons.map((button) => (
              <Button
                key={button.text}
                variant={button.variant as 'outline' | 'default'}
                asChild
              >
                <Link href={button.href}>{button.text}</Link>
              </Button>
            ))}
          </div>

          <div className="mt-8">
            <p className="font-narrow text-brand text-xs font-semibold tracking-wide uppercase">
              Tech I work with
            </p>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {skills.map((skill) => (
                <li key={skill.name}>
                  <a
                    href={skill.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border-brand/30 bg-brand-muted hover:border-brand hover:text-brand inline-block border px-2.5 py-1 text-xs font-medium transition-colors"
                  >
                    {skill.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right: outcomes */}
        <aside className="sheet flex flex-col p-6" aria-label="Outcomes">
          <p className="font-narrow text-brand text-xs font-semibold tracking-wide uppercase">
            {outcomesConfig.kicker}
          </p>
          <h2 className="font-wide mt-2 text-2xl leading-tight font-semibold tracking-tight text-balance">
            {outcomesConfig.title}
          </h2>

          <dl className="mt-5 grid grid-cols-2 gap-px">
            {outcomesConfig.stats.map((stat) => (
              <div key={stat.label} className="border-border border p-3">
                <dt className="font-wide text-brand text-2xl font-semibold">
                  {stat.value}
                </dt>
                <dd className="text-muted-foreground mt-1 text-xs leading-snug">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-5 space-y-4">
            {outcomesConfig.blocks.map((block) => (
              <div key={block.title}>
                <p className="text-brand font-semibold">{block.title}</p>
                <p className="text-muted-foreground mt-1 text-sm leading-relaxed">
                  {block.text}
                </p>
              </div>
            ))}
          </div>

          <p className="border-border text-muted-foreground mt-auto border-t border-dashed pt-4 text-sm italic">
            {outcomesConfig.tagline}
          </p>
        </aside>
      </div>

      <section className="mt-20 md:mt-28" aria-labelledby="featured-heading">
        <div className="section-rule mb-8" />
        <div className="mb-8 grid gap-4 md:grid-cols-[14rem_1fr] md:gap-12">
          <div>
            <p className="font-narrow text-brand text-xs font-semibold tracking-wide uppercase">
              Featured work
            </p>
            <h2
              id="featured-heading"
              className="font-wide mt-2 text-2xl leading-tight font-semibold tracking-tight text-balance md:text-[1.7rem]"
            >
              The Unified Authentication Gateway
            </h2>
          </div>
          <p className="text-muted-foreground max-w-[60ch] self-end leading-relaxed">
            The module I designed, built and rolled out: one authentication
            layer for a multi-market workforce platform. The figure below shows
            how a worker signs in through it. Select any step for detail, or
            read the full case study.
          </p>
        </div>
        <WorkflowSchematic />
        <Link
          href="/projects/unified-authentication-gateway"
          className="link-ink mt-5 inline-block text-sm font-medium"
        >
          Read the case study
        </Link>
      </section>
    </Container>
  );
}
