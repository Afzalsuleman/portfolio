import { Project } from '@/types/project';

// Case-study pages live in src/data/projects/<slug>.mdx. `projectDetailsPageSlug` must match.
// Set `confidential: true` for client work (described at a high level).
// Not listed on purpose: "Jarvis Phase 2" (hold until scope and contribution are confirmed).
export const projects: Project[] = [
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
    title: 'Workforce Access Portal',
    category: 'Production client platform',
    stages: ['Onboarding', 'UAG', 'Multi-market'],
    description:
      'The product context around UAG: workforce onboarding and access for delivery agents, contractors, and on-staff employees across markets and business entities.',
    problem:
      'One platform has to serve different workforce types, entities, and identity mechanisms per market.',
    metric: 'Paper-based toward digital onboarding',
    technologies: ['Java', 'Spring Boot', 'Kafka', 'MySQL', 'Redis'],
    github: '',
    live: '',
    link: '',
    image: '',
    projectDetailsPageSlug: '/projects/workforce-access-portal',
    details: true,
    isWorking: true,
    confidential: true,
  },
  {
    title: 'LeetCode AI Coach',
    category: 'AI-enabled developer tool (independent)',
    description:
      'An AI coding coach delivered through a Telegram bot, on a Java and Spring Boot backend.',
    problem: 'Make coding-problem practice conversational.',
    metric: 'In progress',
    technologies: ['Java', 'Spring Boot', 'Gradle', 'Telegram Bot API'],
    github: '',
    live: '',
    link: '',
    image: '',
    projectDetailsPageSlug: '/projects/leetcode-ai-coach',
    details: true,
    isWorking: true,
  },
];
