// High-level, clickable architecture schematics for case studies (same drawing
// style as the home-page Fig. 1). Use in MDX as: <Architecture id="pracintel" />
// Coordinates are in viewBox units; edges are raw SVG path strings.

export type ArchKind = 'step' | 'accent' | 'db' | 'service';

export interface ArchNode {
  id: string;
  label: string;
  sub?: string;
  kind?: ArchKind;
  x: number; // centre
  y: number; // centre
  w: number;
  h: number;
  /** Small illustrative items drawn inside a tall node (e.g. tenant databases). */
  inner?: string[];
  title: string;
  body: string;
}

export interface ArchEdge {
  d: string;
  dashed?: boolean;
  both?: boolean;
  label?: { x: number; y: number; text: string; anchor?: 'start' | 'middle' };
}

export interface ArchSpec {
  caption: string;
  hint: string;
  ariaLabel: string;
  viewBox: [number, number];
  group?: { x: number; y: number; w: number; h: number; label: string };
  notes?: { x: number; y: number; text: string }[];
  nodes: ArchNode[];
  edges: ArchEdge[];
  initial: string;
  titleBlock: { label: string; value: string }[];
}

export const architectures: Record<string, ArchSpec> = {
  pracintel: {
    caption: 'Fig. 1 — Conceptual: how a request finds its firm’s database',
    hint: 'Select a component to see how it works',
    ariaLabel: 'Multi-tenant microservices architecture schematic',
    viewBox: [1120, 400],
    initial: 'interceptor',
    group: { x: 440, y: 50, w: 210, h: 330, label: 'Four microservices' },
    notes: [{ x: 270, y: 336, text: 'tenant exists? get its DB config' }],
    nodes: [
      {
        id: 'request',
        label: 'Firm request',
        x: 95,
        y: 272,
        w: 130,
        h: 52,
        title: 'A request arrives for a firm',
        body: 'PracIntel V2 is a B2B application for firms, mostly in the US, built around the relationships and transactions between a firm and its clients. Every request belongs to one firm, which is a tenant.',
      },
      {
        id: 'interceptor',
        label: 'Tenant interceptor',
        sub: 'ThreadLocal context',
        kind: 'accent',
        x: 270,
        y: 272,
        w: 160,
        h: 84,
        title: 'Every request goes through the tenant interceptor first',
        body: 'The interceptor checks that the tenant exists. If it does, it gets that tenant’s database configuration, from the Redis cache or, when the cache has nothing, from the master service. It then sets the configuration on the current request thread, and the request continues to the user, client, or LMS service.',
      },
      {
        id: 'redis',
        label: 'Redis cache',
        sub: 'DB config · TTL',
        x: 270,
        y: 108,
        w: 150,
        h: 52,
        title: 'A distributed cache for database configuration',
        body: 'The database configuration is kept in Redis with a TTL, so the master service is not called on every request. It expires after the TTL and is reloaded from the master service.',
      },
      {
        id: 'master',
        label: 'Master service',
        kind: 'service',
        x: 560,
        y: 108,
        w: 150,
        h: 52,
        title: 'Master service',
        body: 'One of the four microservices. It owns the database configuration for every tenant, backed by the master database, and is only called when the cache has no entry. What it returns is cached with a TTL.',
      },
      {
        id: 'masterdb',
        label: 'Master DB',
        kind: 'db',
        x: 800,
        y: 108,
        w: 140,
        h: 52,
        title: 'Master database',
        body: 'Holds the configuration used to find each firm’s database. It is the single source of truth for tenant configuration.',
      },
      {
        id: 'user',
        label: 'User service',
        kind: 'service',
        x: 560,
        y: 205,
        w: 150,
        h: 48,
        title: 'User service',
        body: 'One of the four microservices. It serves requests inside the tenant context the interceptor set.',
      },
      {
        id: 'client',
        label: 'Client service',
        kind: 'service',
        x: 560,
        y: 272,
        w: 150,
        h: 48,
        title: 'Client service',
        body: 'One of the four microservices. It serves requests inside the tenant context the interceptor set.',
      },
      {
        id: 'lms',
        label: 'LMS service',
        kind: 'service',
        x: 560,
        y: 339,
        w: 150,
        h: 48,
        title: 'LMS service',
        body: 'One of the four microservices. It serves requests inside the tenant context the interceptor set.',
      },
      {
        id: 'tenantdb',
        label: 'Tenant databases',
        kind: 'db',
        x: 1030,
        y: 272,
        w: 140,
        h: 190,
        inner: ['Firm A', 'Firm B', 'Firm C'],
        title: 'A separate database for every firm',
        body: 'Multi-tenancy is database-per-tenant: each firm has its own MySQL database, so one firm’s data sits behind its own database boundary. Services use jOOQ for data access with HikariCP connection pooling. Firm A, B, and C are illustrative.',
      },
    ],
    edges: [
      { d: 'M160,272 L188,272' },
      { d: 'M270,228 L270,136', both: true, label: { x: 282, y: 186, text: 'config lookup', anchor: 'start' } },
      { d: 'M345,108 L483,108', label: { x: 414, y: 97, text: 'cache miss' } },
      { d: 'M635,108 L728,108', both: true },
      {
        d: 'M560,82 L560,32 L270,32 L270,80',
        dashed: true,
        label: { x: 415, y: 23, text: 'config returned and cached with a TTL' },
      },
      { d: 'M350,272 C418,272 418,205 483,205' },
      { d: 'M350,272 L483,272' },
      { d: 'M350,272 C418,272 418,339 483,339' },
      { d: 'M635,205 L958,205' },
      { d: 'M635,272 L958,272', label: { x: 800, y: 262, text: 'jOOQ · HikariCP · MySQL' } },
      { d: 'M635,339 L958,339' },
    ],
    titleBlock: [
      { label: 'Project', value: 'PracIntel V2' },
      { label: 'Type', value: 'Multi-tenant B2B SaaS' },
      { label: 'Tenancy', value: 'Database per firm' },
      { label: 'Architecture', value: 'Four microservices' },
    ],
  },

  uag: {
    caption: 'Fig. 1 — Conceptual: how the gateway authenticates a worker',
    hint: 'Select a component to see how it works',
    ariaLabel: 'Unified Authentication Gateway architecture schematic',
    viewBox: [1120, 440],
    initial: 'uag',
    nodes: [
      {
        id: 'client',
        label: 'Client / WAP',
        x: 75,
        y: 230,
        w: 120,
        h: 52,
        title: 'The workforce client',
        body: 'Workers sign in through the Workforce Access Portal. Different markets and business entities identify people differently, so the portal hands authentication to a common gateway.',
      },
      {
        id: 'uag',
        label: 'Unified Authentication Gateway',
        sub: 'Java · Spring Boot module',
        kind: 'accent',
        x: 410,
        y: 230,
        w: 480,
        h: 100,
        title: 'One gateway, behaviour driven by configuration',
        body: 'A standalone authentication module that I developed and owned. It holds reusable authentication logic, and tenant-specific behaviour comes from configuration rather than hardcoding. It reads the tenant configuration, handles the identifier, runs the configured integration, then issues a JWT.',
      },
      {
        id: 'tenantcfg',
        label: 'Tenant configuration',
        kind: 'service',
        x: 310,
        y: 70,
        w: 180,
        h: 52,
        title: 'Tenant configuration',
        body: 'Tenants and markets differ through configuration. A new tenant does not need a new hardcoded flow.',
      },
      {
        id: 'identifier',
        label: 'Identifier handling',
        sub: 'phone · email · custom ID',
        kind: 'service',
        x: 530,
        y: 70,
        w: 200,
        h: 60,
        title: 'One abstraction for identifiers',
        body: 'A worker may be identified by a phone number, an email address, or a custom identifier. They all go through shared logic rather than separate implementations.',
      },
      {
        id: 'integrations',
        label: 'Configured integration',
        kind: 'db',
        x: 940,
        y: 215,
        w: 200,
        h: 262,
        inner: ['SMS', 'Email', 'Okta', 'WMS', 'Card swipe'],
        title: 'The configured authentication integration',
        body: 'The gateway runs the flow configured for the tenant: SMS, email, Okta, WMS, or a physical card swipe. These are integrations the gateway supports. They do not all share one protocol, and each tenant uses the ones it is configured for.',
      },
      {
        id: 'jwt',
        label: 'JWT access',
        kind: 'service',
        x: 270,
        y: 385,
        w: 140,
        h: 52,
        title: 'JWT-based authentication',
        body: 'When the authentication result is a success, the gateway issues a JWT. Authentication stays stateless, with no server-side session.',
      },
      {
        id: 'access',
        label: 'Authenticated',
        sub: 'access',
        x: 75,
        y: 385,
        w: 130,
        h: 52,
        title: 'Authenticated access',
        body: 'The worker carries the JWT and is treated as authenticated until they log out.',
      },
      {
        id: 'blacklist',
        label: 'Redis blacklist',
        sub: 'logout',
        x: 430,
        y: 385,
        w: 140,
        h: 52,
        title: 'Redis logout blacklist',
        body: 'JWT is stateless, so logout needs its own mechanism. A logged-out token is added to a Redis blacklist, and later authentication checks reject any blacklisted token.',
      },
      {
        id: 'grafana',
        label: 'Grafana',
        sub: 'dashboards',
        x: 590,
        y: 385,
        w: 140,
        h: 52,
        title: 'Monitoring and dashboards',
        body: 'Grafana dashboards give visibility into authentication and onboarding, which supported a multi-market rollout.',
      },
    ],
    edges: [
      { d: 'M135,230 L168,230' },
      { d: 'M310,180 L310,96', both: true },
      { d: 'M530,180 L530,100' },
      { d: 'M650,230 L838,230', label: { x: 744, y: 220, text: 'configured integration' } },
      {
        d: 'M838,264 L650,264',
        dashed: true,
        label: { x: 744, y: 284, text: 'authentication result' },
      },
      { d: 'M270,280 L270,358', label: { x: 282, y: 322, text: 'on success', anchor: 'start' } },
      { d: 'M200,385 L142,385' },
      { d: 'M430,280 L430,358', both: true },
      { d: 'M590,280 L590,358' },
    ],
    titleBlock: [
      { label: 'Module', value: 'Unified Authentication Gateway' },
      { label: 'Type', value: 'Pluggable authentication' },
      { label: 'Tokens', value: 'Stateless JWT' },
      { label: 'Logout', value: 'Redis blacklist' },
    ],
  },

  masterdata: {
    caption: 'Fig. 1 — Conceptual: consolidating service-owned identifiers into one master data service',
    hint: 'Select a component to see how it works',
    ariaLabel: 'Master data migration architecture schematic',
    viewBox: [1120, 420],
    initial: 'cron',
    nodes: [
      {
        id: 'services',
        label: 'Existing services',
        kind: 'db',
        x: 130,
        y: 215,
        w: 180,
        h: 190,
        inner: ['LMS', 'FATS', 'ATS'],
        title: 'Each service owned its own identifiers',
        body: 'LMS, FATS and ATS each kept their own copy of the core identity data, with their own IDs and their own databases. When someone resigned, their identifier could disappear from one service and stay in the others, so the data drifted apart and on-call kept hitting the inconsistencies.',
      },
      {
        id: 'schema',
        label: 'Consolidated schema',
        sub: 'fields + relations',
        kind: 'service',
        x: 560,
        y: 70,
        w: 170,
        h: 60,
        title: 'Step 1: one schema from many',
        body: 'We went through the existing services, took their fields and the relations between them, and merged them into a single schema for the new master data database.',
      },
      {
        id: 'cron',
        label: 'Cron migration',
        sub: 'back-off checks',
        kind: 'accent',
        x: 450,
        y: 215,
        w: 170,
        h: 84,
        title: 'Step 2: migrate production data with a cron job',
        body: 'A cron job copies the data from the production services into the new database. It runs with back-off checks, so it eases off instead of loading production, and the migration happens without downtime.',
      },
      {
        id: 'masterdb',
        label: 'Master data DB',
        kind: 'db',
        x: 700,
        y: 215,
        w: 150,
        h: 90,
        title: 'The new master data database',
        body: 'A new database that holds every identifier and the core data related to it, laid out by the consolidated schema.',
      },
      {
        id: 'masterservice',
        label: 'Master data service',
        kind: 'service',
        x: 930,
        y: 215,
        w: 170,
        h: 60,
        title: 'A single master data service',
        body: 'The new service that owns the identifiers and the core data. Instead of each service keeping its own copy, there is now one place that holds them, so there is one place to fix an inconsistency.',
      },
    ],
    edges: [
      { d: 'M130,120 L130,70 L475,70', label: { x: 300, y: 60, text: 'fields and relations' } },
      { d: 'M645,70 L700,70 L700,170', label: { x: 712, y: 120, text: 'defines schema', anchor: 'start' } },
      { d: 'M220,215 L363,215', label: { x: 291, y: 205, text: 'production data' } },
      { d: 'M537,215 L623,215' },
      { d: 'M775,215 L843,215', both: true },
      {
        d: 'M930,245 L930,370 L130,370 L130,312',
        dashed: true,
        label: { x: 530, y: 360, text: 'one source of identifiers for every service' },
      },
    ],
    titleBlock: [
      { label: 'Project', value: 'Master data migration' },
      { label: 'Type', value: 'Data consolidation' },
      { label: 'Method', value: 'Cron job with back-off checks' },
      { label: 'Target', value: 'Master data service' },
    ],
  },
};
