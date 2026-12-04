// All site content lives here. Edit this file to update the portfolio —
// components read from it and never hard-code copy.

export type Link = { label: string; href: string }

export type Experience = {
  role: string
  org: string
  period: string
  location?: string
  summary: string
  highlights: string[]
  tech?: string[]
}

export type Project = {
  title: string
  year: string
  org?: string
  summary: string
  highlights?: string[]
  tech: string[]
  links?: Link[]
}

export type Education = {
  school: string
  credential: string
  period: string
  grade: string
  logo: string
  details?: string
}

export type Achievement = { title: string; year: string; summary: string }

export const profile = {
  name: 'Arif Firdaus',
  fullName: 'Muhammad Arif Firdaus bin Mohd Khaidzir',
  role: 'Software Engineer',
  location: 'Malaysia',
  tagline:
    'I build scalable backend systems and cloud-native applications, with a focus on enterprise architecture and reliable software delivery.',
  about: [
    "I'm a Software Engineer at PETRONAS Digital, currently contributing to two enterprise platforms. I serve as the internal technical lead for an enterprise quality-management platform, driving technical direction across its cloud-native microservices architecture on AWS EKS, application development, DevOps and technical governance. I'm also actively involved in developing a vendor performance management platform, focusing on backend engineering, AWS infrastructure, CI/CD pipelines, data migration and integration with internal and external systems.",
    'My experience spans full-stack development, backend systems, cloud infrastructure and enterprise system integration. I graduated with a B.S. in Computer Science from The Pennsylvania State University in 2023. I enjoy tackling complex engineering challenges, adapting to evolving requirements and delivering reliable solutions that support business objectives.',
  ],
  // Optional contact links: leave a field empty to hide it.
  email: '',
  links: {
    github: 'https://github.com/ariffirdausmk',
    linkedin: '',
    resume: '',
  },
}

export const experience: Experience[] = [
  {
    role: 'Software Engineer',
    org: 'PETRONAS Digital',
    period: '2023 — Present',
    location: 'Kuala Lumpur, Malaysia',
    summary:
      'Delivering enterprise software solutions spanning application development, backend engineering, cloud architecture and technical governance. Contribute to platform development and integration, AWS infrastructure, CI/CD and data workflows while guiding engineering practices and coordinating across development and infrastructure teams.',
    highlights: [
      '2026 — Present | Enterprise Quality Management: Serving as internal technical lead for a web and mobile enterprise platform built on AWS EKS and a microservices architecture. Drive technical direction, guide application and database design, oversee DevOps practices and coordinate cloud infrastructure dependencies across teams.',
      '2026 — Present | Vendor Performance & Delivery Management: Contribute primarily to backend engineering, CI/CD pipelines, AWS ECS infrastructure provisioning and configuration, database changes, data migration and synchronisation, and integrations with internal and external systems. Support rapid, iterative delivery as requirements evolve.',
      '2024 — 2026 | Drone Asset Tracking: Developed a real-time drone asset tracking platform featuring live geospatial monitoring, two-way pilot communication, video streaming and automated notifications. Contributed to the full-stack application and AWS serverless architecture.',
      '2023 — 2024 | Scaffolding Management: Developed an enterprise workflow application using OutSystems to manage scaffolding requests, reviews, approvals, rejections and automated request status tracking.',
    ],
    tech: [
      'AWS',
      'Kubernetes (EKS)',
      'Docker',
      'Next.js',
      'NestJS',
      'TypeScript',
      'OutSystems',
      'Azure DevOps',
    ],
  },
]

export const projects: Project[] = [
  {
    title: 'Enterprise Quality Management Platform',
    year: '2026 — Present',
    org: 'PETRONAS Digital · Technical Lead',
    summary:
      'An enterprise quality-management platform designed to consolidate multiple quality-management systems and business processes into a unified web and mobile application.',
    highlights: [
      'Drive the technical direction of a cloud-native microservices architecture deployed on AWS EKS.',
      'Guide backend development, database design, DevOps practices and integration across application services.',
      'Lead technical coordination for iOS and Android application development.',
      'Coordinate cloud architecture and deployment integrations involving AWS services.',
    ],
    tech: [
      'AWS EKS',
      'Microservices',
      'AWS Lambda',
      'Amazon API Gateway',
      'Amazon CloudFront',
      'Amazon S3',
      'AWS Glue',
      'AWS Secrets Manager',
      'iOS',
      'Android',
    ],
  },
  {
    title: 'Vendor Performance & Delivery Management Platform',
    year: '2026',
    org: 'PETRONAS Digital',
    summary:
      'An internal platform that supports vendor project execution and delivery management by consolidating data from multiple internal and external systems to calculate, monitor and track performance metrics.',
    highlights: [
      'Developed backend services and integrations to consolidate execution data from multiple internal and external systems.',
      'Worked on the AWS ECS-based deployment architecture for the web application and API, including infrastructure provisioning and configuration.',
      'Built and maintained CI/CD pipelines to support rapid, iterative delivery as requirements evolved.',
      'Designed and managed database changes, data migration and synchronisation workflows.',
      'Implemented data processing and synchronisation using AWS Lambda and AWS Glue.',
      'Delivered enhancements in an agile environment with evolving requirements and constrained resources.',
    ],
    tech: [
      'Next.js',
      'AWS ECS',
      'AWS Lambda',
      'AWS Glue',
      'CI/CD',
      'Database Design',
      'Data Migration',
      'System Integration',
    ],
  },
  {
    title: 'Real-time Drone Asset Tracking Platform',
    year: '2024 — 2026',
    org: 'PETRONAS Digital',
    summary:
      'A real-time drone asset tracking platform providing geospatial monitoring, pilot communication and live video streaming through a unified web application.',
    highlights: [
      'Developed a live tracking dashboard with map-based visualisation of drone locations and asset information.',
      'Implemented two-way communication between operators and drone pilots using WebSockets.',
      'Integrated automated email notifications for important operational events.',
      'Built a serverless backend using AWS Lambda, with a dedicated video streaming service on EC2.',
      'Integrated Amazon Kinesis Video Streams and Kinesis Data Streams to support live video and streaming data workflows.',
    ],
    tech: [
      'Next.js',
      'NestJS',
      'TypeScript',
      'WebSockets',
      'AWS Lambda',
      'Amazon EC2',
      'Kinesis Video Streams',
      'Kinesis Data Streams',
    ],
  },
  {
    title: 'Scaffolding Management System',
    year: '2023 — 2024',
    org: 'PETRONAS Digital',
    summary:
      'An OutSystems-based low-code application that streamlines scaffolding request management, covering request submission, review, approval and rejection. Developed the system dashboard and key components of the request forms and data tables, with automated status updates and request lifecycle tracking.',
    tech: ['OutSystems', 'Low-code Development', 'Workflow Automation'],
  },
  {
    title: 'Memory Allocator in C',
    year: '2022',
    summary:
      'Implemented a custom dynamic memory allocator in C, recreating the functionality of malloc, free and realloc using a linked-list-based free list. Achieved 86% memory utilisation through memory management optimisations, with defensive error handling and comprehensive documentation.',
    tech: ['C', 'Systems Programming', 'Memory Management', 'Linked Lists'],
  },
  {
    title: 'Hospital Database Management System',
    year: '2022',
    summary:
      'Developed a web-based hospital database management system backed by a normalised MySQL relational database. Implemented CRUD functionality for patient and doctor records, supported by relational keys and database indexes.',
    tech: ['PHP', 'MySQL', 'SQL', 'HTML/CSS'],
  },
  {
    title: 'Indoor Navigation — HackPSU',
    year: '2022',
    summary:
      'Developed a Python-based indoor navigation tool during a 24-hour HackPSU hackathon. Responsible for the user interface, including the main menu and navigation options, as part of a four-member team.',
    tech: ['Python', 'Hackathon', 'Team of 4'],
  },
  {
    title: 'Insurance Customer Database',
    year: '2019 — 2021',
    summary:
      'Contributed to academic database projects involving the design and management of an insurance customer database, as well as database design and risk-management calculations for a company. The database project received the highest distinction grade.',
    tech: ['Java', 'MySQL', 'Database Design'],
  },
]

export const skills: { group: string; items: string[] }[] = [
  {
    group: 'Programming Languages',
    items: ['TypeScript', 'JavaScript', 'C', 'C++', 'Python', 'Java', 'PHP', 'SQL'],
  },
  {
    group: 'Backend & Frameworks',
    items: ['Node.js', 'NestJS', 'Next.js', 'REST APIs', 'WebSockets', 'OutSystems'],
  },
  {
    group: 'Cloud & Infrastructure',
    items: [
      'AWS',
      'Kubernetes',
      'EKS',
      'ECS',
      'Lambda',
      'API Gateway',
      'CloudFront',
      'S3',
      'EC2',
    ],
  },
  {
    group: 'DevOps & Automation',
    items: ['Docker', 'Azure DevOps', 'CI/CD', 'AWS IAM', 'OIDC'],
  },
  {
    group: 'Databases & Data',
    items: ['PostgreSQL', 'MySQL', 'DynamoDB', 'Database Design', 'PySpark'],
  },
  {
    group: 'Computer Science',
    items: [
      'Data Structures & Algorithms',
      'Operating Systems',
      'Object-Oriented Programming',
      'Memory Management',
    ],
  },
]

export const education: Education[] = [
  {
    school: 'The Pennsylvania State University',
    credential: 'B.S. Computer Science (Engineering)',
    period: 'Aug 2019 — May 2023',
    grade: 'CGPA 3.71',
    logo: '/images/pennstate.png',
    details:
      'Coursework: Data Structures & Algorithms, Operating Systems, Computer Organisation & Design, Database Management Systems, Object-Oriented Programming, Programming Models for Big Data.',
  },
  {
    school: 'Taylor’s University',
    credential: 'American Degree Program',
    period: 'Aug 2018 — May 2019',
    grade: 'CGPA 3.86',
    logo: '/images/taylors.jpg',
  },
  {
    school: 'SM Sains Sultan Mahmud',
    credential: 'Sijil Pelajaran Malaysia (SPM)',
    period: '2013 — 2017',
    grade: '8A+ 1A',
    logo: '/images/sesma.png',
  },
]

export const achievements: Achievement[] = [
  {
    title: 'Research Assistant, Universiti Malaysia Terengganu',
    year: '2016 — 2017',
    summary:
      'Worked as a research assistant collecting data for a herbal wound-healing gel research project, which received a distinction award at an international innovation competition in Japan.',
  },
  {
    title: 'National Science Challenge — Finalist',
    year: '2016',
    summary:
      'Represented Terengganu at the National Science Challenge, reaching the final four teams at Universiti Kebangsaan Malaysia after a week of multidisciplinary Biology, Chemistry and Physics challenges.',
  },
]
