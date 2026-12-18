import Github from '@/components/svgs/Github';
import LinkedIn from '@/components/svgs/LinkedIn';
import Mail from '@/components/svgs/Mail';
import X from '@/components/svgs/X';

// PLACEHOLDERS: search the repo for "your-" and "[Add" to find everything still to fill in.
export const heroConfig = {
  // Personal Information
  name: 'Afzal Sulemani',
  title: 'Software Engineer',
  avatar: '/assets/logo.png', // TODO: add /public/assets/logo.png

  // Kicker + role line shown above/below the name
  kicker: 'Engineer / Builder / Problem Solver',
  role: 'Product-Oriented Full-Stack Engineer', // TODO: confirm wording (resume is backend-focused)

  // Headline + subheadline
  headline: 'I build and operate event-driven distributed systems.',
  subheadline:
    'Software Engineer with 4+ years building scalable distributed systems and high-throughput backend platforms with Java, Spring Boot, Kafka, and AWS. Currently a Consultant Developer at Thoughtworks, working on large-scale logistics and labor management systems for Coupang India.',

  // Skills (names used by the AI assistant prompt + hero stack line)
  skills: [
    { name: 'Java / Spring Boot', href: 'https://spring.io/projects/spring-boot' },
    { name: 'Kafka', href: 'https://kafka.apache.org/' },
    { name: 'Microservices', href: 'https://microservices.io/' },
    { name: 'AWS (EC2 · S3 · CloudFront)', href: 'https://aws.amazon.com/' },
    { name: 'PostgreSQL', href: 'https://www.postgresql.org/' },
    { name: 'Docker / Jenkins', href: 'https://www.docker.com/' },
    { name: 'Python / FastAPI', href: 'https://fastapi.tiangolo.com/' },
    { name: 'TypeScript', href: 'https://www.typescriptlang.org/' },
    { name: 'React / Next.js', href: 'https://nextjs.org/' },
    { name: 'Node.js', href: 'https://nodejs.org/' },
  ],

  // Buttons Configuration (3 CTAs)
  buttons: [
    { variant: 'default', text: 'See the work', href: '/projects', icon: 'Code' },
    { variant: 'outline', text: 'Résumé', href: '/resume', icon: 'CV' },
    { variant: 'outline', text: 'Get in touch', href: '/contact', icon: 'Chat' },
  ],
};

// Right-hand panel in the hero: real outcomes and impact (all figures from the resume)
export const outcomesConfig = {
  kicker: 'Outcomes',
  title: 'Complex workflows, made reliable.',
  blocks: [
    {
      title: 'End-to-end ownership',
      text: 'From architecture and APIs to CI/CD and AWS: I own services through delivery and into production.',
    },
    {
      title: 'Built for scale and recovery',
      text: 'Kafka-based, asynchronous services designed for fault tolerance, strict SLAs, and high-volume real-time events.',
    },
  ],
  stats: [
    { value: '$50M+', label: 'annual transactions across fintech products I led' },
    { value: '22%', label: 'lower infrastructure cost on AWS' },
    { value: '35%', label: 'faster API response with jOOQ tuning' },
    { value: '95%', label: 'automated deployment reliability' },
  ],
  tagline: 'Fewer surprises in production, more time on the work that matters.',
};

// Social Links Configuration
export const socialLinks = [
  {
    name: 'X',
    href: 'https://x.com/your-handle', // TODO: real X/Twitter URL (or delete this entry)
    icon: <X />,
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/your-handle', // TODO: real LinkedIn URL (resume handle: AfzalSulemani)
    icon: <LinkedIn />,
  },
  {
    name: 'GitHub',
    href: 'https://github.com/your-handle', // TODO: real GitHub URL (resume handle: afzalsulemani)
    icon: <Github />,
  },
  {
    name: 'Email',
    href: 'mailto:afzalsulemani9939@gmail.com',
    icon: <Mail />,
  },
];
