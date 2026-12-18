export type StageKind = 'step' | 'paid' | 'denied' | 'layer';

export interface Stage {
  id: string;
  label: string;
  kind: StageKind;
  title: string;
  body: string;
  result?: string;
  href?: string;
  linkText?: string;
}

// The hero schematic: how an operational event moves through the logistics
// platform, and the part I work on. Keep this employer-safe: no internals.
// NOTE: the `id`s are tied to drawing coordinates in WorkflowSchematic.tsx. Keep them; edit the text.
export const stages: Stage[] = [
  {
    id: 'documents',
    label: 'Event sources',
    kind: 'step',
    title: 'Operational events',
    body: 'High-volume, real-time logistics and workforce events are produced across regions. [Add: examples of the event types you handle.]',
  },
  {
    id: 'intake',
    label: 'Kafka',
    kind: 'step',
    title: 'Event streams on Kafka',
    body: 'Events are published to Kafka, which decouples producers from consumers and lets services scale independently.',
    href: '/projects/logistics-labor-management',
    linkText: 'Read the logistics case study',
  },
  {
    id: 'rules',
    label: 'Microservices',
    kind: 'step',
    title: 'Event-driven microservices',
    body: 'Java and Spring Boot services consume the streams and process them asynchronously.',
    href: '/projects/logistics-labor-management',
    linkText: 'Read the logistics case study',
  },
  {
    id: 'clearinghouse',
    label: 'Integration',
    kind: 'step',
    title: 'Platform integration',
    body: 'Data flows between interconnected platforms so each one stays consistent. [Add: how you keep them in sync.]',
  },
  {
    id: 'payer',
    label: 'FATS · LMS · ATS',
    kind: 'step',
    title: 'The core platforms',
    body: 'FATS, LMS, and ATS work together for workforce planning, tracking, and operational efficiency.',
  },
  {
    id: 'paid',
    label: 'Tracking',
    kind: 'paid',
    title: 'Real-time workforce tracking',
    body: 'Workforce activity is tracked in real time from the event streams.',
  },
  {
    id: 'denied',
    label: 'Allocation',
    kind: 'paid',
    title: 'Task allocation',
    body: 'Tasks are allocated to the workforce based on the events and state flowing through the platform.',
  },
  {
    id: 'workers',
    label: 'Async messaging',
    kind: 'layer',
    title: 'Asynchronous messaging',
    body: 'Asynchronous messaging and distributed workflows give the services scalability and fault tolerance.',
  },
  {
    id: 'aws',
    label: 'AWS',
    kind: 'layer',
    title: 'The infrastructure underneath',
    body: 'Services run on AWS, with Docker and Jenkins CI/CD in my earlier work. [Add: what you use today.]',
  },
];

export const titleBlock = [
  { label: 'Drawn by', value: 'Afzal Sulemani' },
  { label: 'Role', value: 'Consultant Developer' },
  { label: 'Employer', value: 'Thoughtworks' },
  { label: 'Location', value: '[Add location]' },
];
