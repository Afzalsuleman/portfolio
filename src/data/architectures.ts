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
        body: 'The database configuration is kept in Redis with a TTL, so the master service is not called on every request. [Add: the TTL value, and how a changed configuration is picked up.]',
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
        body: 'Holds the configuration used to find each firm’s database. [Add: what else it holds, if anything.]',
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
        body: 'One of the four microservices. It serves requests inside the tenant context the interceptor set. [Add: what this service owns.]',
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
        body: 'One of the four microservices. It serves requests inside the tenant context the interceptor set. [Add: what this service owns.]',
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
        body: 'One of the four microservices. It serves requests inside the tenant context the interceptor set. [Add: what LMS stands for and what this service owns.]',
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
};
