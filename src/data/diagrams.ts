// Captions for case-study diagrams. The diagrams themselves are the Mermaid
// sources in /diagrams/*.mmd (verbatim from the user's project.md), pre-rendered
// to /public/diagrams/<id>-{light,dark}.svg by scripts/render-diagrams.sh.
// Use in MDX as: <Diagram id="uag-architecture" />
export const diagramCaptions: Record<string, string> = {
  'uag-architecture':
    'Conceptual architecture: the gateway’s known responsibilities and relationships at a high level. Not a source-derived component diagram.',
  'uag-sequence':
    'Conceptual sequence. Endpoint order, validation placement, and provider callbacks are intentionally high level.',
  'uag-logout':
    'Conceptual logout flow. Key format, expiry, and where validation happens are not described here.',
  'wap-context':
    'Conceptual product context. It separates the portal from the gateway contribution and is not a verified end-to-end implementation sequence.',
  'wap-rollout': 'Summary of known rollout context. Not a deployment topology.',
  'mysql-migration':
    'Deliberately generic view of a controlled data migration. It does not describe the actual implementation.',
  'pracintel-routing':
    'Conceptual request and tenant-routing flow: the architectural intent, not a verified execution path.',
  'pracintel-tenancy':
    'Conceptual database-per-tenant architecture. Tenant labels are illustrative, not customer names or a confirmed tenant count.',
  'pracintel-admin':
    'The SuperAdmin and role-based access concepts. Not a complete permission matrix.',
  'leetcode-coach':
    'Broad interaction concept only. Prompt orchestration, model provider, and persistence are not described.',
};
