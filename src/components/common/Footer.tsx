import { socialLinks } from '@/config/Hero';
import { Link } from 'next-view-transitions';
import React from 'react';

import Container from './Container';

export default function Footer() {
  return (
    <Container className="max-w-5xl pt-6 pb-12">
      <footer className="sheet grid text-sm sm:grid-cols-3">
        <div className="border-border border-b px-5 py-4 sm:border-r sm:border-b-0">
          <p className="font-narrow text-muted-foreground text-xs">Drawn by</p>
          <p className="font-semibold">Afzal Sulemani</p>
        </div>
        <div className="border-border border-b px-5 py-4 sm:border-r sm:border-b-0">
          <p className="font-narrow text-muted-foreground text-xs">Contact</p>
          <ul className="flex flex-wrap gap-x-4">
            {socialLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  {...(link.href.startsWith('mailto:')
                    ? {}
                    : { target: '_blank', rel: 'noopener noreferrer' })}
                  className="link-ink inline-block py-1 font-medium"
                >
                  {link.name === 'X' ? 'X (Twitter)' : link.name}
                </a>
              </li>
            ))}
            <li className="sm:hidden">
              <Link href="/blog" className="link-ink inline-block py-1 font-medium">
                Writing
              </Link>
            </li>
          </ul>
        </div>
        <div className="px-5 py-4">
          <p className="font-narrow text-muted-foreground text-xs">Revision</p>
          <p className="font-semibold" suppressHydrationWarning>
            {new Date().getFullYear()}
          </p>
        </div>
      </footer>
    </Container>
  );
}
