import fs from 'node:fs';
import path from 'node:path';

/**
 * Loads content/chatbot-knowledge.md once per server instance.
 * Spring analogy: like a @Value-injected resource that is read at startup.
 */
let cached: string | null = null;

export function getKnowledge(): string {
  if (cached !== null) return cached;
  try {
    cached = fs.readFileSync(
      path.join(process.cwd(), 'content', 'chatbot-knowledge.md'),
      'utf8',
    );
  } catch (error) {
    console.error('chatbot-knowledge.md could not be read', error);
    cached = '';
  }
  return cached;
}
