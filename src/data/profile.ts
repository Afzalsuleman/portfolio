// Single source of truth for personal info. Edit here; pages read from this file.
export const SHOW_CLIENT_NAMES = true; // set false to anonymize clients everywhere

export const profile = {
  name: "Afzal Sulemani",
  role: "Software Engineer — Distributed Systems & Backend",
  kicker: "Engineer / Builder / Problem Solver",
  summary:
    "AI-driven Software Engineer with 4+ years of experience building scalable distributed systems and high-throughput backend platforms using Java, Spring Boot, Kafka, and AWS. Focused on scalability, performance, fault tolerance, clean code, and system reliability.",
  email: "afzalsulemani9939@gmail.com",
  phone: "9939828946",
  // TODO: add real profile URLs (the resume only lists the handles "AfzalSulemani" / "afzalsulemani")
  links: { linkedin: "", github: "", leetcode: "" },
};

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Java", "Python", "SQL"] },
  { group: "Backend", items: ["Spring Boot", "Microservices", "RESTful APIs", "Kafka", "JPA", "jOOQ"] },
  { group: "Streaming", items: ["Kafka", "Distributed Systems", "Event-Driven Architecture"] },
  { group: "Cloud & DevOps", items: ["AWS (EC2, S3, CloudFront)", "Docker", "CI/CD (Jenkins)"] },
  { group: "Databases", items: ["PostgreSQL", "MySQL", "MongoDB", "Redis"] },
  { group: "Methodologies", items: ["Agile", "TDD", "Pair Programming", "System Design"] },
];

export const heroChips = ["Java", "Spring Boot", "Kafka", "AWS", "PostgreSQL", "Docker", "Python"];

export const experience = [
  {
    company: "Thoughtworks",
    client: "Coupang India",
    title: "Consultant Developer",
    start: "Aug 2025",
    end: "Present",
    points: [
      "Contributing to large-scale Logistics and Labor Management Systems (LMS) powering operations across Korea, Taiwan, and other regions.",
      "Working on interconnected platforms including FATS, LMS, and ATS for workforce planning, tracking, and operational efficiency.",
      "Developing and optimizing event-driven microservices using Java, Spring Boot, Kafka, and AWS, processing high-volume real-time event streams.",
      "Using asynchronous messaging and distributed workflows to improve scalability and fault tolerance across services.",
      "Collaborating with global teams on production-grade systems with strict SLAs.",
    ],
  },
  {
    company: "Hexaview Technologies",
    title: "Application Engineer",
    start: "Sep 2022",
    end: "Aug 2025",
    points: [
      "Led development of 3+ enterprise fintech products handling $50M+ in annual transactions.",
      "Architected cloud-native backend systems on AWS EC2/S3, reducing infrastructure costs by 22%.",
      "Built CI/CD pipelines with Jenkins and Docker, achieving 95% automated deployment reliability.",
      "Developed scalable RESTful APIs and optimized backend workflows for high-availability enterprise applications.",
      "Mentored 4 junior developers in Java and backend best practices, improving team productivity.",
    ],
  },
];

export const education = [
  { school: "Meerut Institute of Technology", degree: "B.Tech in Computer Science", start: "2019", end: "2023" },
];

export const achievements = [
  "Received the ‘Pat on the Back’ award 4 times for consistently high-quality work and dedication.",
  "Top 6% on LeetCode: 1210+ problems solved with a 1200+ day streak.",
];

// Journey = chronological milestones derived from the resume. Add personal story items here later.
export const journey = [
  { year: "2019", title: "Started B.Tech in Computer Science", body: "Meerut Institute of Technology." },
  { year: "2022", title: "Joined Hexaview Technologies", body: "Application Engineer: led 3+ fintech products ($50M+ annual transactions) and mentored 4 junior developers." },
  { year: "2023", title: "Graduated", body: "B.Tech in Computer Science." },
  { year: "2025", title: "Joined Thoughtworks", body: "Consultant Developer on Coupang India’s logistics and labor management platforms." },
];
