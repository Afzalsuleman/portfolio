// Captions for case-study diagrams. The diagrams themselves are the Mermaid
// sources in /diagrams/*.mmd (verbatim from the user's project.md), pre-rendered
// to /public/diagrams/<id>-{light,dark}.svg by scripts/render-diagrams.sh.
// Use in MDX as: <Diagram id="uag-sequence" />
export const diagramCaptions: Record<string, string> = {
  'uag-sequence':
    'Conceptual sequence. Endpoint order, validation placement, and provider callbacks are intentionally high level.',
  'leetcode-coach':
    'Broad interaction concept only. Prompt orchestration, model provider, and persistence are not described.',
};
