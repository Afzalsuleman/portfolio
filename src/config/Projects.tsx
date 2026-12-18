import { Project } from '@/types/project';

// Case-study pages live in src/data/projects/<slug>.mdx. `projectDetailsPageSlug` must match.
// Set `confidential: true` for client work (described at a high level).
export const projects: Project[] = [
  {
    title: 'Logistics & Labor Management Systems',
    category: 'Logistics platform',
    stages: ['Kafka', 'Microservices', 'FATS · LMS · ATS'],
    description:
      'Event-driven backend services for workforce operations across multiple countries, supporting real-time workforce tracking and task allocation across interconnected platforms.',
    problem:
      'Process high-volume real-time operational events reliably, with strict SLAs, across several distributed platforms.',
    metric: 'Real-time tracking across multiple countries',
    technologies: ['Java', 'Spring Boot', 'Kafka', 'AWS', 'PostgreSQL'],
    github: '',
    live: '',
    link: '',
    image: '',
    projectDetailsPageSlug: '/projects/logistics-labor-management',
    details: true,
    isWorking: true,
    confidential: true,
  },
  {
    title: 'Practice Intel: Multi-Tenancy Architecture',
    category: 'Multi-tenant SaaS',
    stages: ['Master Service', 'RBAC', 'jOOQ'],
    description:
      'A multi-tenant backend with a centralized Master Service for tenant lifecycle, RBAC with a Super Admin role, and jOOQ-optimized queries.',
    problem:
      'Onboard multiple organizations securely onto one platform while keeping database connections and queries fast.',
    metric: '35% faster API response · 92% unit test coverage',
    technologies: ['Java', 'Spring Boot', 'jOOQ', 'AWS SES', 'JUnit', 'Mockito'],
    github: '',
    live: '',
    link: '',
    image: '',
    projectDetailsPageSlug: '/projects/practice-intel-multi-tenancy',
    details: true,
    isWorking: true,
    confidential: true,
  },
  {
    title: '[Add project title]',
    category: '[Category]',
    description:
      '[Add: one or two sentences. Add a case study MDX file in src/data/projects/ and set details: true.]',
    technologies: ['[Tech]'],
    github: '',
    live: '',
    link: '',
    image: '',
    projectDetailsPageSlug: '',
    details: false,
    isWorking: false,
  },
];
