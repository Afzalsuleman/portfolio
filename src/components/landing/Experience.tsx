import { experiences } from '@/config/Experience';
import { Link } from 'next-view-transitions';
import React from 'react';

import Chapter from '../common/Chapter';
import { ExperienceTimeline } from '../experience/ExperienceCard';

export default function Experience() {
  return (
    <Chapter
      id="experience"
      num="IV"
      label="Experience"
      title="Where I have done the work"
      description="Teams across Korea, Taiwan, India and Germany, on production systems with strict SLAs."
    >
      <ExperienceTimeline experiences={experiences.slice(0, 3)} />
      <Link
        href="/work-experience"
        className="link-ink mt-8 inline-block text-sm font-medium"
      >
        Full work history
      </Link>
    </Chapter>
  );
}
