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
    company: 'Thoughtworks (Client: Coupang India)',
    position: 'Consultant Developer',
    location: '[Add location]',
    image: '', // TODO: add e.g. /company/thoughtworks.png
    description: [
      'Contributing to large-scale *Logistics and Labor Management Systems (LMS)* powering operations across Korea, Taiwan, and other regions.',
      'Working on interconnected platforms including *FATS, LMS, and ATS*, supporting workforce planning, tracking, and operational efficiency.',
      'Developing and optimizing *event-driven microservices* using *Java, Spring Boot, Kafka, and AWS*, processing high-volume real-time logistics and operational event streams.',
      'Using *asynchronous messaging and distributed workflows* to improve scalability and fault tolerance across services.',
      'Collaborating with global teams on production-grade systems with *strict SLAs* and scalability requirements.',
    ],
    startDate: 'Aug 2025',
    endDate: 'Present',
    website: 'https://www.thoughtworks.com',
    technologies: ['Java', 'Spring Boot', 'Kafka', 'AWS', 'PostgreSQL'],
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
