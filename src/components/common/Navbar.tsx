'use client';

import { navbarConfig } from '@/config/Navbar';
import { Link } from 'next-view-transitions';
import { usePathname } from 'next/navigation';
import React from 'react';

import ThemeSwitch from './ThemeSwitch';
import WormToggle from './WormToggle';

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 px-3 pt-3">
      <nav className="border-border bg-background/75 mx-auto flex max-w-5xl items-center justify-between gap-4 rounded-full border px-4 py-2 shadow-sm backdrop-blur-md sm:px-5">
        <Link
          href="/"
          className="inline-flex shrink-0 items-center text-[1.05rem] font-semibold tracking-tight whitespace-nowrap sm:[font-stretch:125%]"
        >
          <span className="border-foreground sm:mr-2 inline-flex size-8 items-center justify-center border-2 text-xs font-bold tracking-tight">
            {navbarConfig.mark}
          </span>
          <span className="hidden sm:inline">{navbarConfig.wordmark}</span>
          <span className="text-muted-foreground hidden font-normal sm:inline">
            {' '}
            / {navbarConfig.subtitle}
          </span>
        </Link>
        <div className="flex items-center gap-2 sm:gap-6">
          <ul className="flex items-center gap-2.5 text-sm sm:gap-5">
            {navbarConfig.navItems.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={`font-narrow font-semibold transition-colors ${
                      active
                        ? 'text-foreground underline decoration-2 underline-offset-[6px]'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="flex items-center gap-1">
            <WormToggle />
            <ThemeSwitch />
          </div>
        </div>
      </nav>
    </header>
  );
}
