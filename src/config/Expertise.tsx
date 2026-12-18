export interface ExpertisePillar {
  title: string;
  description: string;
}

export const expertise: ExpertisePillar[] = [
  {
    title: 'Event-Driven Microservices',
    description:
      'Java and Spring Boot services built around Kafka, processing high-volume real-time event streams with asynchronous messaging and distributed workflows.',
  },
  {
    title: 'Distributed Systems',
    description:
      'Scalability and fault tolerance across interconnected platforms, working to strict SLAs with globally distributed teams.',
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
