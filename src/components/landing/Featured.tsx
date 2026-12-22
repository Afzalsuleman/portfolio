import { Link } from 'next-view-transitions';
import React from 'react';

import Chapter from '../common/Chapter';
import WorkflowSchematic from './WorkflowSchematic';

export default function Featured() {
  return (
    <Chapter
      id="featured"
      num="I"
      label="Featured work"
      title="The Unified Authentication Gateway"
      description="The module I designed, built and rolled out: one authentication layer for a multi-market workforce platform. Select any step in the figure for detail."
    >
      <WorkflowSchematic />
      <Link
        href="/projects/unified-authentication-gateway"
        className="link-ink mt-6 inline-block text-sm font-medium"
      >
        Read the case study
      </Link>
    </Chapter>
  );
}
