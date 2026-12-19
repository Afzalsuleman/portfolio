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

// The hero schematic: how a workforce user authenticates through the Unified
// Authentication Gateway (conceptual). Keep this employer-safe: no internals.
// NOTE: the `id`s are tied to drawing coordinates in WorkflowSchematic.tsx. Keep them; edit the text.
export const stages: Stage[] = [
  {
    id: 'documents',
    label: 'Workforce user',
    kind: 'step',
    title: 'A worker signs in',
    body: 'Delivery agents, contractors, and on-staff employees authenticate with a phone number, an email address, or a custom identifier.',
  },
  {
    id: 'intake',
    label: 'WAP',
    kind: 'step',
    title: 'Workforce Access Portal',
    body: 'The portal handles onboarding and access across markets and business entities, and hands authentication to the gateway.',
    href: '/projects/workforce-access-portal',
    linkText: 'Read the platform case study',
  },
  {
    id: 'rules',
    label: 'UAG',
    kind: 'step',
    title: 'Unified Authentication Gateway',
    body: 'The module I own: reusable authentication logic whose tenant-specific behaviour comes from configuration.',
    href: '/projects/unified-authentication-gateway',
    linkText: 'Read the gateway case study',
  },
  {
    id: 'clearinghouse',
    label: 'Provider',
    kind: 'step',
    title: 'Configured provider',
    body: 'The configured flow runs against SMS, email, Okta, WMS, or a physical card swipe. Providers do not all share one protocol.',
    href: '/projects/unified-authentication-gateway',
    linkText: 'Read the gateway case study',
  },
  {
    id: 'payer',
    label: 'Auth result',
    kind: 'step',
    title: 'Authentication result',
    body: 'The provider returns a result to the gateway, which decides what happens next.',
  },
  {
    id: 'paid',
    label: 'JWT access',
    kind: 'paid',
    title: 'JWT-based access',
    body: 'On success the user gets a JWT, keeping authentication stateless.',
  },
  {
    id: 'denied',
    label: 'Logout',
    kind: 'denied',
    title: 'Logout and invalidation',
    body: 'On logout the token goes into a Redis-backed blacklist, so later checks reject it.',
    href: '/projects/unified-authentication-gateway',
    linkText: 'Read the gateway case study',
  },
  {
    id: 'workers',
    label: 'Tenant configuration',
    kind: 'layer',
    title: 'Configuration, not hardcoding',
    body: 'Tenants and markets differ through configuration, so a new tenant does not need a new hardcoded flow.',
  },
  {
    id: 'aws',
    label: 'Observability',
    kind: 'layer',
    title: 'Visibility into operations',
    body: 'Grafana dashboards give visibility into authentication and onboarding.',
  },
];

export const titleBlock = [
  { label: 'Drawn by', value: 'Afzal Sulemani' },
  { label: 'Role', value: 'Full-stack engineer' },
  { label: 'Module', value: 'Authentication gateway' },
  { label: 'Location', value: '[Add location]' },
];
