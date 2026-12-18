import Github from '@/components/svgs/Github';
import LinkedIn from '@/components/svgs/LinkedIn';
import Mail from '@/components/svgs/Mail';

// PLACEHOLDERS: search the repo for "your-" and "[Add" to find everything still to fill in.
export const heroConfig = {
  // Personal Information
  name: 'Afzal Sulemani',
  title: 'Backend Engineer',
  avatar: '/assets/logo.png', // TODO: add /public/assets/logo.png

  // Kicker + role line shown above/below the name
  kicker: 'Engineer / Builder / Problem Solver',
  role: 'Backend Engineer · Java & Distributed Systems',

  // Headline + subheadline
  headline: 'I build and operate backend systems for real workforces.',
  subheadline:
    'Backend engineer with 4+ years building production Java and Spring Boot systems: integrations, authentication, databases, and event-driven services. At Thoughtworks I own the Unified Authentication Gateway inside a multi-market workforce platform for Coupang India.',

  // Skills (names used by the AI assistant prompt + hero stack line)
  skills: [
    { name: 'Java / Spring Boot', href: 'https://spring.io/projects/spring-boot' },
    { name: 'JWT / Redis', href: 'https://redis.io/' },
    { name: 'Kafka', href: 'https://kafka.apache.org/' },
    { name: 'Microservices', href: 'https://microservices.io/' },
    { name: 'AWS (EC2 · S3 · CloudFront)', href: 'https://aws.amazon.com/' },
    { name: 'MySQL / PostgreSQL', href: 'https://www.mysql.com/' },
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
      text: 'I own the Unified Authentication Gateway module from design through rollout, including provider integrations and dashboards.',
    },
    {
      title: 'Built for many markets',
      text: 'Configuration-driven authentication that serves different tenants, identifiers, and providers without per-tenant code.',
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
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/afzalsulemani/',
    icon: <LinkedIn />,
  },
  {
    name: 'GitHub',
    href: 'https://github.com/Afzalsuleman',
    icon: <Github />,
  },
  {
    name: 'Email',
    href: 'mailto:afzalsulemani9939@gmail.com',
    icon: <Mail />,
  },
];
