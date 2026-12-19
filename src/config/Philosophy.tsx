export interface Principle {
  title: string;
  description: string;
}

export const philosophy: Principle[] = [
  {
    title: 'Configuration over code',
    description:
      'Differences between tenants, markets and providers belong in configuration. One well-designed abstraction beats a new hardcoded flow for every customer.',
  },
  {
    title: 'Design for failure, not just the happy path',
    description:
      'Caches expire, providers time out, threads get reused. I plan for the unhappy path early, with throttling, clean-up, fallbacks and visibility.',
  },
  {
    title: 'Ground AI in real data, keep people in the loop',
    description:
      'AI works best when it is grounded in the system’s own code, tickets and history, and when it recommends rather than decides. I show confidence and leave the call to the engineer.',
  },
];
