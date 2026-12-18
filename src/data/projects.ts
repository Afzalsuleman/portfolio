import { SHOW_CLIENT_NAMES } from "./profile";

export type CaseStudy = {
  slug: string;
  category: string;
  title: string;
  client: string; // real name
  clientAnon: string; // shown when SHOW_CLIENT_NAMES is false
  summary: string;
  tags: string[];
  stack: string[];
  context: string;
  problem: string[];
  architecture: { n: string; title: string; text: string }[];
  implementation: string[];
  results: string[];
  lessons: string[];
};

// Only facts from the resume are used. Sections marked TODO need your details.
export const projects: CaseStudy[] = [
  {
    slug: "logistics-labor-management",
    category: "Logistics platform",
    title: "Logistics & Labor Management Systems",
    client: "Coupang India",
    clientAnon: "a global e-commerce logistics company",
    summary:
      "Event-driven backend services for workforce operations across multiple countries, built to keep real-time tracking and task allocation reliable at high volume.",
    tags: ["kafka", "event-driven", "distributed-systems"],
    stack: ["Java", "Spring Boot", "Kafka", "AWS", "PostgreSQL"],
    context:
      "Labor Management Systems for workforce operations across Korea, Taiwan, and other regions, spanning interconnected platforms: FATS, LMS, and ATS.",
    problem: [
      "High-volume real-time operational events must be processed with strict SLAs.",
      "Several distributed platforms need consistent data flow between them.",
      "Critical logistics workflows depend on responsive APIs and database queries.",
    ],
    architecture: [
      { n: "01", title: "Event ingestion", text: "Operational events published to Kafka topics." },
      { n: "02", title: "Event-driven services", text: "Spring Boot microservices consume and process events asynchronously." },
      { n: "03", title: "Workforce tracking & allocation", text: "Real-time tracking and task allocation driven by the event streams." },
      { n: "04", title: "Platform integration", text: "Data flows between FATS, LMS, and ATS." },
    ],
    implementation: [
      "Designed and enhanced Kafka-based services for real-time workforce tracking and task allocation.",
      "Optimized high-volume APIs and database queries to improve responsiveness.",
      "Applied asynchronous messaging and distributed processing for scalability and fault tolerance.",
    ],
    results: [
      "Improved responsiveness of critical logistics workflows.",
      "Better scalability and fault tolerance across services.",
      // TODO: add measurable numbers (throughput, latency) if you can share them
    ],
    lessons: ["TODO: add your own lessons learned."],
  },
  {
    slug: "practice-intel-multi-tenancy",
    category: "Multi-tenant SaaS",
    title: "Practice Intel — Multi-Tenancy Architecture",
    client: "Practice Intel",
    clientAnon: "a healthcare practice-management product",
    summary:
      "A multi-tenant backend with a centralized Master Service, RBAC, and jOOQ-optimized queries that cut API response time by 35%.",
    tags: ["multi-tenancy", "rbac", "performance"],
    stack: ["Java", "Spring Boot", "AWS SES", "jOOQ", "JUnit", "Mockito"],
    context: "Secure onboarding of multiple organizations onto one platform.",
    problem: [
      "Each organization needs isolated, secure access.",
      "Tenant lifecycle and database connections must be managed centrally.",
      "Query performance had to improve as tenants grew.",
    ],
    architecture: [
      { n: "01", title: "Master Service", text: "Centralized tenant lifecycle management." },
      { n: "02", title: "Tenant routing", text: "Database connections optimized using hashing strategies." },
      { n: "03", title: "Access control", text: "RBAC plus a Super Admin role for organization-wide governance." },
      { n: "04", title: "Data layer", text: "SQL queries optimized with jOOQ." },
    ],
    implementation: [
      "Designed and implemented the multi-tenancy architecture for secure organization onboarding.",
      "Built the Master Service and optimized database connections with hashing strategies.",
      "Implemented RBAC and introduced a Super Admin role.",
      "Optimized SQL with jOOQ; tested with JUnit and Mockito.",
    ],
    results: ["API response time reduced by 35%.", "92% unit test coverage."],
    lessons: ["TODO: add your own lessons learned."],
  },
];

export const clientName = (p: CaseStudy) => (SHOW_CLIENT_NAMES ? p.client : p.clientAnon);
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
