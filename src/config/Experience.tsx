export interface Experience {
  company: string;
  position: string;
  location: string;
  image: string;
  description: string[];
  startDate: string;
  endDate: string;
  website?: string;
  x?: string;
  linkedin?: string;
  github?: string;
  technologies: string[];
  isCurrent: boolean;
}

// Description text supports *emphasis* with asterisks.
export const experiences: Experience[] = [
  {
    isCurrent: true,
    company: 'Thoughtworks',
    position: 'Consultant Developer',
    location: '[Add location]',
    image: '', // TODO: add e.g. /company/thoughtworks.png
    description: [
      'Embedded with the cross-functional teams of a large e-commerce platform, working across *Korea, Taiwan and India*.',
      'Delivered for *BFSI* teams across several *Indian markets*, and currently working with a *Germany*-based team.',
      'Shipped backend platforms and *AI-assisted engineering tools* for enterprise clients: unified authentication, data consolidation, and a *RAG ticket assistant* that on-call teams reported closing tickets *~80% faster*.',
      'Worked with globally distributed teams on production systems with *strict SLAs*, across time zones and business domains.',
    ],
    startDate: 'Aug 2025',
    endDate: 'Present',
    website: 'https://www.thoughtworks.com',
    technologies: ['Java', 'Spring Boot', 'Kafka', 'MySQL', 'Redis', 'AWS', 'RAG'],
  },
  {
    isCurrent: false,
    company: 'Hexaview Technologies',
    position: 'Application Engineer',
    location: '[Add location]',
    image: '', // TODO: add e.g. /company/hexaview.png
    description: [
      'Led development of *3+ enterprise fintech products* handling *$50M+ in annual transactions*.',
      'Architected *cloud-native backend systems* on AWS EC2/S3, reducing infrastructure costs by *22%*.',
      'Implemented *CI/CD pipelines* with Jenkins and Docker, achieving *95% automated deployment reliability*.',
      'Developed scalable *RESTful APIs* and optimized backend workflows for high-availability enterprise applications.',
      'Mentored *4 junior developers* in Java and backend engineering best practices, improving team productivity.',
    ],
    startDate: 'Sep 2022',
    endDate: 'Aug 2025',
    website: 'https://hexaviewtech.com',
    technologies: ['Java', 'Spring Boot', 'AWS', 'Jenkins', 'Docker', 'PostgreSQL'],
  },
];
