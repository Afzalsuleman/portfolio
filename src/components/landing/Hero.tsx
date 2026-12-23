import { heroConfig, outcomesConfig } from '@/config/Hero';
import { Link } from 'next-view-transitions';
import React from 'react';

import Container from '../common/Container';
import CountUp from '../common/CountUp';
import { Button } from '../ui/button';
import DustLetter from './DustLetter';

export default function Hero() {
  const { name, kicker, role, headline, subheadline, buttons, skills } =
    heroConfig;
  const [first, ...rest] = name.split(' ');
  const last = rest.join(' ');

  return (
    <section aria-label="Introduction" className="overflow-x-clip">
      <Container className="max-w-6xl pt-14 md:pt-24">
        <p className="font-narrow text-brand flex items-center gap-3 text-xs font-semibold tracking-wider whitespace-nowrap uppercase sm:text-sm sm:tracking-widest">
          <span className="bg-brand h-px w-6 sm:w-10" />
          {kicker}
        </p>
        <h1 className="font-wide mt-5 text-[clamp(3.2rem,11.5vw,8rem)] leading-[0.92] font-semibold tracking-[-0.035em]">
          <span className="block">{first}</span>
          <span className="text-outline block md:ml-[7vw]">
            <DustLetter char={last.charAt(0)} />
            {last.slice(1)}
          </span>
        </h1>

        <div className="mt-10 grid gap-8 md:mt-14 md:grid-cols-[1fr_1.15fr] md:items-start md:gap-14">
          <p className="font-wide max-w-[20ch] text-xl leading-snug font-medium sm:text-2xl">
            {role}
          </p>
          <div>
            <p className="text-lg leading-snug font-semibold">{headline}</p>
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
          </div>
        </div>
      </Container>

      {/* Outcomes ribbon */}
      <Container className="mt-28 max-w-6xl md:mt-24" aria-label="Outcomes">
        <div className="flex items-baseline justify-between gap-6">
          <p className="font-narrow text-brand text-xs font-semibold tracking-widest uppercase">
            {outcomesConfig.kicker}
          </p>
          <p className="font-wide text-right text-base font-medium sm:text-lg">
            {outcomesConfig.title}
          </p>
        </div>
        <dl className="border-border divide-border mt-4 grid grid-cols-2 divide-x divide-y border-y md:grid-cols-4 md:divide-y-0">
          {outcomesConfig.stats.map((stat) => (
            <div key={stat.label} className="px-4 py-6 first:pl-0 md:px-6">
              <dt className="font-wide text-brand text-[clamp(2rem,4.5vw,3.4rem)] leading-none font-semibold tracking-tight">
                <CountUp value={stat.value} />
              </dt>
              <dd className="text-muted-foreground mt-3 max-w-[22ch] text-sm leading-snug">
                {stat.label}
              </dd>
            </div>
          ))}
        </dl>
        <div className="mt-6 grid gap-6 md:grid-cols-[1fr_1fr_1fr] md:gap-10">
          {outcomesConfig.blocks.map((block) => (
            <div key={block.title}>
              <p className="font-semibold">{block.title}</p>
              <p className="text-muted-foreground mt-1 text-sm leading-relaxed">
                {block.text}
              </p>
            </div>
          ))}
          <p className="text-muted-foreground self-end text-sm italic">
            {outcomesConfig.tagline}
          </p>
        </div>
      </Container>

      {/* Tech marquee */}
      <div
        className="marquee border-border mt-14 border-y py-4 md:mt-20"
        aria-label="Tech I work with"
      >
        <ul className="marquee-track font-narrow text-foreground text-sm font-semibold tracking-widest uppercase">
          {[...skills, ...skills].map((skill, i) => (
            <li
              key={`${skill.name}-${i}`}
              aria-hidden={i >= skills.length ? true : undefined}
              className="flex items-center"
            >
              {skill.name}
              <span className="text-brand mx-8" aria-hidden="true">
                ✦
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
