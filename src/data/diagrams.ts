// Architecture diagrams for case studies. Every node and edge comes from the
// user's project notes (project.md). All are CONCEPTUAL: label them as such.
// Use in MDX as: <Diagram id="uag-architecture" />

export type NodeKind = 'step' | 'accent' | 'db' | 'decision' | 'layer';

export interface DiagramNode {
  id: string;
  label: string;
  sub?: string;
  kind?: NodeKind;
  /** Vertical slot within the column (0-based, may be fractional). Defaults to order. */
  row?: number;
}

export type DiagramEdge = [from: string, to: string, label?: string, style?: 'dashed'];

export interface FlowSpec {
  type: 'flow';
  caption: string;
  columns: DiagramNode[][];
  edges: DiagramEdge[];
  nodeWidth?: number;
}

export interface SequenceSpec {
  type: 'sequence';
  caption: string;
  participants: { id: string; label: string }[];
  messages: { from: string; to: string; text: string; dashed?: boolean }[];
}

export type DiagramSpec = FlowSpec | SequenceSpec;

export const diagrams: Record<string, DiagramSpec> = {
  'uag-architecture': {
    type: 'flow',
    caption:
      'Conceptual architecture: the gateway’s responsibilities and relationships at a high level. Not a source-derived component diagram.',
    columns: [
      [{ id: 'client', label: 'Workforce client / WAP', row: 2.5 }],
      [
        {
          id: 'uag',
          label: 'Unified Authentication Gateway',
          kind: 'accent',
          row: 2.5,
        },
      ],
      [
        { id: 'cfg', label: 'Tenant configuration' },
        {
          id: 'ident',
          label: 'Identifier handling',
          sub: 'phone · email · custom ID',
        },
        {
          id: 'integ',
          label: 'Configured integration',
          sub: 'SMS · email · Okta · WMS · card swipe',
        },
        { id: 'jwt', label: 'JWT-based authentication' },
        { id: 'redis', label: 'Redis logout blacklist', kind: 'db' },
        { id: 'graf', label: 'Grafana monitoring', kind: 'layer' },
      ],
      [{ id: 'access', label: 'Authenticated access', row: 3 }],
    ],
    edges: [
      ['client', 'uag'],
      ['uag', 'cfg'],
      ['uag', 'ident'],
      ['uag', 'integ'],
      ['uag', 'jwt'],
      ['uag', 'redis'],
      ['uag', 'graf'],
      ['jwt', 'access'],
    ],
  },

  'uag-sequence': {
    type: 'sequence',
    caption:
      'Conceptual sequence. Endpoint order, validation placement, and provider callbacks are intentionally high level.',
    participants: [
      { id: 'u', label: 'Workforce user / client' },
      { id: 'g', label: 'Authentication Gateway' },
      { id: 'c', label: 'Tenant configuration' },
      { id: 'p', label: 'Identity provider' },
      { id: 'r', label: 'Redis' },
      { id: 'a', label: 'Protected application' },
    ],
    messages: [
      { from: 'u', to: 'g', text: 'Authentication request' },
      { from: 'g', to: 'c', text: 'Resolve tenant config' },
      { from: 'c', to: 'g', text: 'Configuration', dashed: true },
      { from: 'g', to: 'p', text: 'Run configured flow' },
      { from: 'p', to: 'g', text: 'Result', dashed: true },
      { from: 'g', to: 'u', text: 'JWT on success', dashed: true },
      { from: 'u', to: 'a', text: 'Request with JWT' },
      { from: 'a', to: 'g', text: 'Validate (conceptual)' },
      { from: 'g', to: 'r', text: 'Check blacklist' },
      { from: 'r', to: 'g', text: 'Lookup result', dashed: true },
      { from: 'g', to: 'a', text: 'Decision (conceptual)', dashed: true },
    ],
  },

  'uag-logout': {
    type: 'flow',
    caption:
      'Conceptual logout flow. Key format, expiry, and where validation happens are not described here.',
    nodeWidth: 150,
    columns: [
      [{ id: 'l1', label: 'User initiates logout' }],
      [{ id: 'l2', label: 'Logout handling' }],
      [{ id: 'l3', label: 'Token added to Redis blacklist', kind: 'db' }],
      [{ id: 'l4', label: 'Subsequent authentication checks' }],
      [{ id: 'l5', label: 'Token blacklisted?', kind: 'decision', row: 0.5 }],
      [
        { id: 'l6', label: 'Reject token' },
        { id: 'l7', label: 'Continue normal token validation' },
      ],
    ],
    edges: [
      ['l1', 'l2'],
      ['l2', 'l3'],
      ['l3', 'l4'],
      ['l4', 'l5'],
      ['l5', 'l6', 'Yes'],
      ['l5', 'l7', 'No'],
    ],
  },

  'wap-context': {
    type: 'flow',
    caption:
      'Conceptual product context. It separates the portal from the gateway contribution and is not a verified end-to-end implementation sequence.',
    nodeWidth: 150,
    columns: [
      [{ id: 'w1', label: 'Workforce user' }],
      [
        { id: 'w2', label: 'Workforce Access Portal' },
        { id: 'w8', label: 'Kafka (broader platform context)', kind: 'layer' },
      ],
      [
        { id: 'w3', label: 'Unified Authentication Gateway', kind: 'accent' },
        { id: 'w7', label: 'JWT-based authenticated access', kind: 'step' },
      ],
      [{ id: 'w4', label: 'Configured authentication flow' }],
      [{ id: 'w5', label: 'Identity or authentication provider' }],
    ],
    edges: [
      ['w1', 'w2'],
      ['w2', 'w3'],
      ['w3', 'w4'],
      ['w4', 'w5'],
      ['w3', 'w7'],
      ['w2', 'w8', 'event-driven context', 'dashed'],
    ],
  },

  'wap-rollout': {
    type: 'flow',
    caption:
      'Summary of known rollout context. Not a deployment topology.',
    columns: [
      [{ id: 'r1', label: 'WAP / gateway rollout', row: 0.5 }],
      [{ id: 'r2', label: 'Multiple markets', row: 0.5 }],
      [
        { id: 'r3', label: 'Direct contribution: 3 markets', kind: 'accent' },
        { id: 'r4', label: 'Broader gateway migration: 6 markets' },
      ],
    ],
    edges: [
      ['r1', 'r2'],
      ['r2', 'r3'],
      ['r2', 'r4'],
    ],
  },

  'mysql-migration': {
    type: 'flow',
    caption:
      'Deliberately generic view of a controlled data migration. It does not describe the actual implementation.',
    nodeWidth: 150,
    columns: [
      [{ id: 'm1', label: 'Existing production master data' }],
      [{ id: 'm2', label: 'Migration process' }],
      [{ id: 'm3', label: 'Target data store', kind: 'db' }],
      [{ id: 'm4', label: 'Validation / verification' }],
      [{ id: 'm5', label: 'Production readiness' }],
      [{ id: 'm6', label: 'Cutover or continued production use' }],
    ],
    edges: [
      ['m1', 'm2'],
      ['m2', 'm3'],
      ['m3', 'm4'],
      ['m4', 'm5'],
      ['m5', 'm6'],
    ],
  },

  'pracintel-resolution': {
    type: 'flow',
    caption:
      'Conceptual: how a request’s tenant is resolved. Architectural intent, not a verified execution path.',
    nodeWidth: 150,
    columns: [
      [{ id: 'p1', label: 'Incoming API request' }],
      [{ id: 'p2', label: 'TenantInterceptor', kind: 'accent' }],
      [{ id: 'p3', label: 'Resolve tenant identity' }],
      [{ id: 'p4', label: 'Tenant context held in ThreadLocal' }],
      [{ id: 'p5', label: 'Backend service' }],
    ],
    edges: [
      ['p1', 'p2'],
      ['p2', 'p3'],
      ['p3', 'p4'],
      ['p4', 'p5'],
    ],
  },

  'pracintel-routing': {
    type: 'flow',
    caption:
      'Conceptual: how a service call reaches the tenant’s database, and when tenant context is cleared.',
    nodeWidth: 150,
    columns: [
      [{ id: 'q1', label: 'Backend service' }],
      [{ id: 'q2', label: 'Database routing' }],
      [{ id: 'q3', label: 'Select tenant datasource' }],
      [{ id: 'q4', label: 'HikariCP connection pool' }],
      [{ id: 'q5', label: 'MySQL tenant database', kind: 'db' }],
      [{ id: 'q6', label: 'Return result, clear tenant context' }],
    ],
    edges: [
      ['q1', 'q2'],
      ['q2', 'q3'],
      ['q3', 'q4'],
      ['q4', 'q5'],
      ['q5', 'q6'],
    ],
  },

  'pracintel-tenancy': {
    type: 'flow',
    caption:
      'Conceptual database-per-tenant architecture. Tenant labels are illustrative, not customer names or a confirmed tenant count.',
    columns: [
      [{ id: 't1', label: 'Spring Boot application', row: 1 }],
      [{ id: 't2', label: 'Tenant resolution and routing', kind: 'accent', row: 1 }],
      [
        { id: 't3', label: 'Tenant A datasource' },
        { id: 't4', label: 'Tenant B datasource' },
        { id: 't5', label: 'Tenant C datasource' },
      ],
      [
        { id: 't6', label: 'Tenant A MySQL database', kind: 'db' },
        { id: 't7', label: 'Tenant B MySQL database', kind: 'db' },
        { id: 't8', label: 'Tenant C MySQL database', kind: 'db' },
      ],
    ],
    edges: [
      ['t1', 't2'],
      ['t2', 't3'],
      ['t2', 't4'],
      ['t2', 't5'],
      ['t3', 't6'],
      ['t4', 't7'],
      ['t5', 't8'],
    ],
  },

  'pracintel-admin': {
    type: 'flow',
    caption:
      'The SuperAdmin and role-based access concepts. Not a complete permission matrix.',
    nodeWidth: 150,
    columns: [
      [{ id: 'a1', label: 'Authenticated user', row: 0.5 }],
      [{ id: 'a2', label: 'Authorization layer', row: 0.5 }],
      [{ id: 'a3', label: 'Role / permissions', kind: 'decision', row: 0.5 }],
      [
        { id: 'a4', label: 'Platform-level administrative capabilities' },
        { id: 'a5', label: 'Access within resolved tenant context' },
      ],
      [
        { id: 'a6', label: 'Administrative operations' },
        { id: 'a7', label: 'Tenant-scoped operations' },
      ],
    ],
    edges: [
      ['a1', 'a2'],
      ['a2', 'a3'],
      ['a3', 'a4', 'SuperAdmin'],
      ['a3', 'a5', 'Tenant role'],
      ['a4', 'a6'],
      ['a5', 'a7'],
    ],
  },

  'leetcode-coach': {
    type: 'flow',
    caption:
      'Broad interaction concept only. Responses return along the same path. Prompt design, model provider, and persistence are not described.',
    nodeWidth: 150,
    columns: [
      [{ id: 'c1', label: 'Developer' }],
      [{ id: 'c2', label: 'Telegram chat' }],
      [{ id: 'c3', label: 'Telegram bot' }],
      [{ id: 'c4', label: 'Spring Boot backend', kind: 'accent' }],
      [{ id: 'c5', label: 'AI integration layer' }],
      [{ id: 'c6', label: 'LLM' }],
    ],
    edges: [
      ['c1', 'c2'],
      ['c2', 'c3'],
      ['c3', 'c4'],
      ['c4', 'c5'],
      ['c5', 'c6'],
    ],
  },
};
