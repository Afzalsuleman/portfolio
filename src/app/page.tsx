import ChapterRail from '@/components/common/ChapterRail';
import Contact from '@/components/landing/Contact';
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
  { id: 'contact', num: 'VII', label: 'Contact' },
];

export default function Page() {
  return (
    <main className="min-h-screen">
      <ChapterRail items={chapters} />
      <Hero />
      <Featured />
      <Work />
      <Expertise />
      <Experience />
      <Philosophy />
      <About />
      <Contact />
    </main>
  );
}
