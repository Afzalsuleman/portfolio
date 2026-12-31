import { Project } from '@/types/project';

// Case-study pages live in src/data/projects/<slug>.mdx. `projectDetailsPageSlug` must match.
// Set `confidential: true` for client work (described at a high level).
// Not listed on purpose: "Jarvis Phase 2" (hold until scope and contribution are confirmed).
export const projects: Project[] = [
  {
    title: 'On-Call Ticket Assistant (RAG)',
    category: 'AI-enabled engineering tool',
    stages: ['Knowledge base', 'Similar-ticket retrieval', 'Grounded recommendation'],
    description:
      'A retrieval-augmented assistant for a client’s on-call engineers. It matches each new ticket against their code, past tickets and playbooks, then recommends who to talk to and what to do next.',
    problem:
      'On-call engineers lost time diagnosing tickets and finding who had solved the same problem before.',
    metric: 'Tickets closed ~80% faster (client-reported)',
    technologies: ['RAG', 'Vector search', 'LLM', 'Knowledge base'],
    github: '',
    live: '',
    link: '',
    image: '',
    projectDetailsPageSlug: '/projects/ticket-resolution-assistant',
    details: true,
    isWorking: true,
    confidential: true,
  },
  {
    title: 'Unified Authentication Gateway',
    category: 'Production backend module',
    stages: ['Tenant config', 'Identity providers', 'JWT + Redis'],
    description:
      'A standalone, configuration-driven authentication module in a multi-market workforce platform, supporting phone, email, and custom identifiers across SMS, email, Okta, WMS, and card-swipe flows.',
    problem:
      'Different markets and entities need different identity flows, without duplicating authentication logic per tenant.',
    metric: 'Rolled out across a six-market migration',
    technologies: ['Java', 'Spring Boot', 'JWT', 'Redis', 'Okta', 'Grafana'],
    github: '',
    live: '',
    link: '',
    image: '',
    projectDetailsPageSlug: '/projects/unified-authentication-gateway',
    details: true,
    isWorking: true,
    confidential: true,
  },
  {
    title: 'PracIntel V2',
    category: 'Multi-tenant B2B SaaS (independent)',
    stages: ['Tenant interceptor', 'Redis config cache', 'Database per firm'],
    description:
      'A B2B platform for firms, built as four microservices. A tenant interceptor finds each firm’s database configuration, cached in Redis with a TTL, so every firm gets its own database.',
    problem:
      'Keep each firm’s data in its own database while every request finds the right one without hitting the configuration service each time.',
    metric: 'Database per firm',
    technologies: ['Java', 'Spring Boot', 'Microservices', 'MySQL', 'Redis', 'jOOQ'],
    github: '',
    live: '',
    link: '',
    image: '',
    projectDetailsPageSlug: '/projects/pracintel-v2',
    details: true,
    isWorking: true,
  },
  {
    title: 'Z Notch',
    category: 'Free macOS app for developers',
    stages: ['Agent status files', 'Alert rules', 'Notch panel'],
    description:
      'A native Mac app that turns the notch into 14 everyday tools, and tells you when Claude Code or Copilot is waiting for your answer. Anyone can read the source, build it and use it.',
    problem:
      'Coding agents wait for permission in a terminal nobody is looking at, and every small tool costs a switch to another window.',
    metric: 'Free, 14 tools, full source on GitHub',
    technologies: ['Swift', 'SwiftUI', 'AppKit', 'Metal'],
    github: 'https://github.com/Afzalsuleman/z-notch',
    live: 'https://z-notch.vercel.app',
    link: '',
    image: '/projects/z-notch/share.jpg',
    projectDetailsPageSlug: '/projects/z-notch',
    details: true,
    isWorking: true,
    hideOnHome: true,
  },
  {
    title: 'Master Data Migration',
    category: 'Production data engineering',
    stages: ['Consolidate schema', 'Cron migration', 'Master data service'],
    description:
      'Services kept their own copies of the same identity data and drifted apart. I consolidated them into a master data service and migrated over 100 million production records with a cron job, with zero downtime.',
    problem: 'Resigned or changed identities showed up in some services but not others, causing inconsistencies on call.',
    metric: '100M+ records migrated, zero downtime',
    technologies: ['MySQL', 'Cron-based migration', 'Master data service'],
    github: '',
    live: '',
    link: '',
    image: '',
    projectDetailsPageSlug: '/projects/mysql-master-data-migration',
    details: true,
    isWorking: true,
    confidential: true,
  },
  {
    title: 'React to Next.js Migration',
    category: 'Frontend performance and SEO',
    stages: ['Client-rendered React', 'Next.js', 'Server-side rendering'],
    description:
      'A client’s React frontend was slow to load in distant regions and hard for search engines to index. I migrated the whole frontend to Next.js with server-side rendering.',
    problem:
      'Load times of around 3 seconds in other regions, and weak SEO because new pages needed a crawler to be discovered.',
    metric: 'Server-rendered, SEO-ready pages',
    technologies: ['React', 'Next.js', 'Server-side rendering', 'SEO'],
    github: '',
    live: '',
    link: '',
    image: '',
    projectDetailsPageSlug: '/projects/react-to-nextjs-migration',
    details: true,
    isWorking: true,
    confidential: true,
    hideOnHome: true,
  },
];
