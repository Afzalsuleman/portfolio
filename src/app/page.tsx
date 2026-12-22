import ChapterRail from '@/components/common/ChapterRail';
import About from '@/components/landing/About';
import Experience from '@/components/landing/Experience';
import Expertise from '@/components/landing/Expertise';
import Featured from '@/components/landing/Featured';
import Hero from '@/components/landing/Hero';
import Philosophy from '@/components/landing/Philosophy';
import Work from '@/components/landing/Projects';
import React from 'react';

const chapters = [
  { id: 'featured', num: 'I', label: 'Featured' },
  { id: 'work', num: 'II', label: 'Work' },
  { id: 'focus', num: 'III', label: 'Focus' },
  { id: 'experience', num: 'IV', label: 'Experience' },
  { id: 'notes', num: 'V', label: 'Notes' },
  { id: 'about', num: 'VI', label: 'About' },
];

export default function Page() {
  return (
    <main className="min-h-screen pb-24">
      <ChapterRail items={chapters} />
      <Hero />
      <Featured />
      <Work />
      <Expertise />
      <Experience />
      <Philosophy />
      <About />
    </main>
  );
}
