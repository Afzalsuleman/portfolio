export interface ExpertisePillar {
  title: string;
  description: string;
}

export const expertise: ExpertisePillar[] = [
  {
    title: 'AI & Retrieval (RAG)',
    description:
      'Retrieval-augmented assistants grounded in a client’s own code, architecture and past tickets: similarity matching with match scores, and recommendations that name who solved it before and what to do next. Built to assist engineers, not replace them.',
  },
  {
    title: 'Event-Driven Microservices & Distributed Systems',
    description:
      'Java and Spring Boot services built around Kafka, processing high-volume real-time event streams with asynchronous messaging, working to strict SLAs with globally distributed teams.',
  },
  {
    title: 'Cloud & DevOps',
    description:
      'AWS (EC2, S3, CloudFront), Docker, and Jenkins CI/CD pipelines. Cloud-native backends that cut infrastructure cost by 22% with 95% automated deployment reliability.',
  },
  {
    title: 'Authentication & Multi-Tenancy',
    description:
      'Configuration-driven, tenant-aware authentication with JWT and a Redis logout blacklist, plus a database-per-tenant SaaS design with RBAC and SuperAdmin access.',
  },
  {
    title: 'Performance & Data',
    description:
      'PostgreSQL, MySQL, MongoDB, and Redis. SQL optimized with jOOQ to reduce API response time by 35%, and APIs tuned for responsiveness on critical workflows.',
  },
  {
    title: 'Quality & Mentoring',
    description:
      'TDD, pair programming, and 92% unit test coverage with JUnit and Mockito. Mentored 4 junior developers in Java and backend best practices.',
  },
];
