export const personal = {
  name: 'Karthik Dilliraj',
  firstName: 'Karthik',
  lastName: 'Dilliraj',
  title: 'Senior Software Developer · AI/ML',
  roles: [
    'applied AI systems',
    'computer vision pipelines',
    'full-stack platforms',
    'resilient backend services',
  ],
  email: 'karthikshaik@gmail.com',
  phone: '+1 (819) 328-1227',
  location: 'Ottawa, ON, Canada',
  linkedin: 'https://linkedin.com/in/karthik-dilliraj-06a2479a',
  github: 'https://github.com/karthikdilliraj',
  availability: 'Open to opportunities',
  summary:
    'Senior Software Developer with 7+ years building scalable, high-availability backend systems, now focused on applied AI/ML. I ship CNN-based computer vision, Python and C#/.NET services, and React interfaces — taking features from prototype to production with a focus on performance, reliability, and test coverage.',
};

export const stats = [
  { value: 7, suffix: '+', label: 'Years shipping software' },
  { value: 15, suffix: '+', label: 'Technologies in production' },
  { value: 3, suffix: '', label: 'Teams & platforms' },
];

export const skills = {
  languages: ['Python', 'C#/.NET', 'TypeScript', 'JavaScript', 'Node.js', 'Java'],
  ml: [
    'PyTorch',
    'anomalib',
    'CNNs',
    'Computer Vision',
    'OpenCV',
    'scikit-learn',
    'pandas',
    'NumPy',
  ],
  backend: ['REST APIs', 'GraphQL', 'FastAPI', 'Express.js', 'Microservices', 'Event-driven'],
  database: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis'],
  devops: ['Docker', 'Kubernetes', 'Azure DevOps', 'GitLab CI/CD'],
  testing: ['Jest', 'pytest', 'Playwright', 'API & UI test suites'],
};

export type Experience = {
  company: string;
  role: string;
  location: string;
  period: string;
  current?: boolean;
  blurb: string;
  tags: string[];
  highlights: string[];
};

export const experience: Experience[] = [
  {
    company: 'Averian Inc.',
    role: 'Senior Software Developer — AI/ML',
    location: 'Ottawa, ON',
    period: 'Jun 2026 — Present',
    current: true,
    blurb:
      'AI Validator — an AI-powered visual inspection platform for automated quality detection.',
    tags: ['C#/.NET', 'Python', 'PyTorch', 'React', 'Docker', 'CUDA'],
    highlights: [
      'Built features across a microservice platform for automated visual inspection — backend APIs in C#/.NET, Python ML workers, and a React/TypeScript web app deployed with Docker.',
      'Trained and integrated CNN-based anomaly detection models with PyTorch and anomalib, extending the platform with new detection algorithms and configurable training options.',
      'Improved model training performance and stability across NVIDIA (CUDA) and Apple Silicon GPUs through profiling, benchmarking, and root-cause analysis.',
      'Prototyped vision-language models and object segmentation (SAM) to broaden inspection capabilities and reduce the need for model training.',
      'Built automatic image routing that uses CNN image embeddings to match each capture to its correct input source, removing manual selection for operators.',
      'Shipped dataset upload and export, multi-input projects, and automated API and UI test suites.',
    ],
  },
  {
    company: 'Elastalink',
    role: 'Web Developer — Full Stack',
    location: 'Ottawa, ON',
    period: 'May 2020 — Jun 2026',
    blurb: 'Distributed APIs, search, and production platforms serving real members and payments.',
    tags: ['Node.js', 'TypeScript', 'GraphQL', 'Python', 'React', 'PostgreSQL'],
    highlights: [
      'Built and maintained high-availability backend APIs serving production workloads across multiple platforms — designed for low latency, resilience, and operational excellence using Node.js, TypeScript, and Python/FastAPI.',
      'Developed data-intensive services handling real-time member data, search, and content delivery — applying indexing, query optimization, and caching strategies to meet performance requirements under load.',
      'Designed a distributed microservice backend with a GraphQL API layer for WITT Jobs, including full-text search across candidates, employers, and opportunities with status filtering and relevance ranking.',
      'Built an event-driven notification pipeline with configurable frequency and retry logic — moving features autonomously from proof-of-concept to production release with comprehensive test coverage.',
      'Operated Athive, a payments and subscription platform serving thousands of active users, with transactional integrity and graceful failure handling across async workflows.',
      'Added background task scheduling, membership lifecycle automation, and real-time push delivery — with structured logging and error tracking in Sentry.',
    ],
  },
  {
    company: 'Infosys',
    role: 'Senior Systems Engineer — Security & IAM',
    location: 'Chennai, India',
    period: 'Jun 2016 — Dec 2018',
    blurb: 'Enterprise Java backend solutions for large-scale, highly available environments.',
    tags: ['Java', 'Oracle', 'IAM', 'UNIX', 'System Integration'],
    highlights: [
      'Designed and delivered enterprise backend solutions in Java for large-scale, highly available environments.',
      'Worked across system integration, custom workflow development, and post-go-live production support for multiple enterprise clients.',
      'Specialized in Identity and Access Management (IAM) with OIM, OAM, ODSEE, OBIP, OUD, and Active Directory.',
    ],
  },
];

export const education = [
  {
    institution: 'Carleton University',
    degree: 'Master of Engineering',
    field: 'Electrical & Computer Engineering',
    period: '2019 — 2020',
    gpa: '11.6 / 12',
    highlights: [
      'Capstone: predicted Air Quality Index (AQI) with ML models in Python — data pipelines, feature engineering, and model evaluation on real telemetry.',
      'Coursework: built a multi-sensor data collection and analysis application in C/C++, ensuring accurate value estimation across heterogeneous data streams.',
    ],
  },
];

export const focusAreas = [
  {
    title: 'Applied AI / ML',
    description:
      'CNN anomaly detection, vision-language models, segmentation, and dataset tooling that make models useful in production.',
    icon: 'brain',
  },
  {
    title: 'Backend Engineering',
    description:
      'High-availability APIs, microservices, GraphQL, event-driven workflows, and data-intensive services built to stay up.',
    icon: 'server',
  },
  {
    title: 'Product Engineering',
    description:
      'React and TypeScript interfaces, automated API and UI tests, and the last mile that turns a prototype into a release.',
    icon: 'layers',
  },
];

export const projects = [
  {
    id: 'ai-validator',
    title: 'AI Validator',
    description:
      'An AI-powered visual inspection platform that automates defect detection with CNN anomaly models, configurable training, and operator-friendly dataset workflows.',
    role: 'Senior Software Developer — AI/ML · Averian',
    tech: ['Python', 'PyTorch', 'anomalib', 'C#/.NET', 'React', 'Docker', 'CUDA'],
    highlights: [
      'CNN anomaly detection with PyTorch + anomalib',
      'Image routing via CNN embeddings',
      'CUDA & Apple Silicon training optimization',
      'Automated API and UI test suites',
    ],
    category: 'AI / ML',
    featured: true,
  },
  {
    id: 'expense-tracker',
    title: 'Expense Tracker',
    description:
      'Full-stack personal finance app for tracking expenses, managing budgets, and splitting costs with groups. Features JWT auth, multi-currency support, and analytics dashboards.',
    role: 'Personal project',
    tech: [
      'Java',
      'Spring Boot',
      'React',
      'TypeScript',
      'PostgreSQL',
      'Redis',
      'Docker',
      'Tailwind CSS',
    ],
    highlights: [
      'Multi-currency with snapshot exchange rates',
      'Budget alerts & analytics dashboards',
      'Group expense splitting with role-based access',
      'Recurring expenses with auto-generation',
      'JWT + rotating refresh tokens',
    ],
    category: 'Full Stack',
    featured: true,
  },
  {
    id: 'witt-jobs',
    title: 'WITT Jobs',
    description:
      'Distributed microservice backend and GraphQL API for a jobs platform, with custom full-text search across candidates, employers, and opportunities.',
    role: 'Web Developer · Elastalink',
    tech: ['Node.js', 'GraphQL', 'Microservices', 'PostgreSQL', 'TypeScript'],
    highlights: [
      'GraphQL API layer over distributed services',
      'Relevance-ranked full-text search',
      'Status filtering across three entities',
      'Event-driven notification pipeline',
    ],
    category: 'Backend',
    featured: false,
  },
  {
    id: 'athive',
    title: 'Athive',
    description:
      'Production payments and subscription platform serving thousands of active users, with background scheduling, membership automation, and real-time notifications.',
    role: 'Web Developer · Elastalink',
    tech: ['Node.js', 'PostgreSQL', 'Redis', 'Sentry', 'REST APIs'],
    highlights: [
      'Transactional integrity across async workflows',
      'Membership lifecycle automation',
      'Real-time push notification delivery',
      'Structured logging and error tracking',
    ],
    category: 'Backend',
    featured: false,
  },
  {
    id: 'weather-app',
    title: 'Weather App',
    description:
      'Real-time weather forecasting app built in both React and Vue 3. The React version uses Radix UI and Framer Motion; Vue uses Reka UI and VueUse — both backed by a Node.js/Express API.',
    role: 'Personal project',
    tech: ['React', 'Vue 3', 'TypeScript', 'Framer Motion', 'Tailwind CSS', 'Node.js', 'Express'],
    highlights: [
      'React (Radix UI) and Vue 3 (Reka UI) implementations',
      'Real-time weather data integration',
      'Custom animations and headless components',
      'Shared Node.js/Express backend',
    ],
    category: 'Frontend',
    featured: false,
  },
  {
    id: 'quiz-app',
    title: 'Quiz App',
    description:
      'Interactive quiz application implemented in both React and Vue 3, with smooth animations, TypeScript type safety, and a single-file component architecture.',
    role: 'Personal project',
    tech: ['React', 'Vue 3', 'TypeScript', 'Framer Motion', 'Vite'],
    highlights: [
      'React (Framer Motion) and Vue 3 (Composition API)',
      'Smooth page transitions and animations',
      'TypeScript throughout',
      'Lucide icon integration',
    ],
    category: 'Frontend',
    featured: false,
  },
];

export const projectCategories = ['All', 'AI / ML', 'Full Stack', 'Backend', 'Frontend'];
