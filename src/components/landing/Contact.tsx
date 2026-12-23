import { availability, closingScene, contactLinks } from '@/config/Contact';
import { resumeConfig } from '@/config/Resume';
import React from 'react';

import Container from '../common/Container';
import Reveal from '../common/Reveal';
import { Button } from '../ui/button';

/**
 * The closing scene: the trail ends on a dune, with the ways to get in touch.
 * DoodleLayer reads `data-doodle-stop` and walks the Fremen to that spot.
 */
export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative mt-20 scroll-mt-24 overflow-x-clip md:mt-28"
    >
      <Container className="max-w-6xl">
        <Reveal>
          <div className="flex items-center gap-4">
            <span className="font-wide text-brand text-sm font-semibold">
              VII
            </span>
            <span className="bg-border h-px flex-1" />
            <span className="font-narrow text-muted-foreground text-xs font-semibold tracking-widest uppercase">
              Contact
            </span>
          </div>
          <h2
            id="contact-heading"
            className="font-wide mt-8 max-w-[18ch] text-[clamp(2.1rem,6vw,4.4rem)] leading-[1.02] font-semibold tracking-tight text-balance"
          >
            {closingScene.title}
          </h2>
          <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="bg-paid size-2 rounded-full" aria-hidden="true" />
            <span className="font-semibold">{availability.status}</span>
            <span className="text-muted-foreground text-sm">
              {availability.detail}
            </span>
          </p>
          <p className="text-muted-foreground mt-3 max-w-[52ch] leading-relaxed">
            {closingScene.text}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <Button asChild size="lg">
              <a href={`mailto:${contactLinks.email}`}>Email me</a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a
                href={contactLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a
                href={resumeConfig.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                Resume
              </a>
            </Button>
          </div>
        </Reveal>
      </Container>

      <div className="closing-dune" aria-hidden="true">
        <svg viewBox="0 0 1440 220" preserveAspectRatio="none">
          <path
            className="closing-dune-back"
            d="M0 120C220 60 420 130 700 96S1180 20 1440 84V220H0Z"
          />
          <path
            className="closing-dune-front"
            d="M0 176C260 130 520 184 800 142S1240 96 1440 140V220H0Z"
          />
        </svg>
        <span data-doodle-stop className="closing-dune-stop" />
      </div>
    </section>
  );
}
