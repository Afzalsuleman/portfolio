import About from '@/components/landing/About';
import Experience from '@/components/landing/Experience';
import Expertise from '@/components/landing/Expertise';
import Hero from '@/components/landing/Hero';
import Philosophy from '@/components/landing/Philosophy';
import Work from '@/components/landing/Projects';
import React from 'react';

export default function Page() {
  return (
    <main className="min-h-screen pb-24">
      <Hero />
      <Work />
      <Expertise />
      <Experience />
      <Philosophy />
      <About />
    </main>
  );
}
