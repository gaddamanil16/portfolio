/**
 * ✏️  Core profile + navigation.
 * Content below comes from Anil's résumé. Anything marked TODO is not in the résumé yet.
 */
export const profile = {
  name: 'Anil Gaddam',
  handle: 'anilgaddam',
  role: 'Senior Software Engineer',
  roleLong: 'Senior Software Engineer · Machine Learning & Distributed Systems',
  location: 'Toronto, Ontario',
  email: 'anilgaddamatwork@gmail.com',
  status: 'Toronto · U.S. TN eligible', // shown in the status bar; set to '' to hide
  tagline: 'I architect multi-agent AI systems, ML platforms and distributed data pipelines.',
  description:
    'Anil Gaddam — Senior Software Engineer (ML & distributed systems) in Toronto. Multi-agent AI, RAG, streaming pipelines, SRE automation.',
  photo: { src: '/anil.jpg', alt: 'Portrait of Anil Gaddam', width: 560, height: 842 },
  resume: '/resume.pdf',
  about: [
    'Senior Software Engineer with 9+ years of experience architecting scalable ML platforms, multi-agent AI systems, and distributed data pipelines.',
    'I design and deploy production-grade multi-agent orchestration systems (Google ADK, RAG-enabled knowledge retrieval) for enterprise-wide SRE automation, with strong observability and scaled deployment across OpenShift and GCP.',
    'Skilled in Python, cloud-native ML orchestration (Airflow, Kubeflow) and CI/CD automation (GitLab, GitHub Actions) across hybrid cloud environments. Canadian citizen, U.S. TN eligible (no H-1B sponsorship required).',
  ],
  skillGroups: [
    { label: 'Languages', items: ['Java', 'Node.js', 'Python', 'SQL'] },
    { label: 'AI / ML infrastructure', items: ['Agent Development Kit (ADK)', 'LLM orchestration', 'RAG architecture', 'Time-series forecasting', 'Transformer models', 'Vector DBs'] },
    { label: 'Distributed systems & cloud', items: ['CI/CD (GitLab, Jenkins)', 'Distributed caching', 'Docker', 'GCP', 'Kafka', 'Kubernetes (CKAD)', 'OpenShift'] },
    { label: 'Frameworks & databases', items: ['Node.js', 'NoSQL', 'PostgreSQL', 'React', 'Spring Boot'] },
    { label: 'Data & streaming', items: ['Apache Airflow', 'Apache Spark', 'gRPC', 'Kafka', 'OpenTelemetry', 'RabbitMQ'] },
  ],
  /** Short list used on the home page + terminal. */
  skills: ['Python', 'Java', 'Node.js', 'Google ADK', 'RAG', 'Kafka', 'Kubernetes', 'OpenShift', 'GCP', 'PostgreSQL'],
  highlights: [
    { label: 'Years of experience', value: '9+' },
    { label: 'MTTR reduction (SRE Agent)', value: '30%+' },
    { label: 'Agent accuracy boost (200+ incidents)', value: '50%' },
    { label: 'Messages/sec streaming pipelines', value: '30K+' },
    { label: 'Annual remediation cost saved', value: '$250K' },
  ],
};

export type NavItem = { label: string; href: string; icon: 'md' | 'ts' | 'json' | 'tsx' | 'rss'; hint: string };

/** The "file explorer". Order = order in the sidebar. `label` is the fake filename. */
export const nav: NavItem[] = [
  { label: 'README.md', href: '/', icon: 'md', hint: 'Home — overview of everything' },
  { label: 'education.md', href: '/education', icon: 'md', hint: 'Education timeline' },
  { label: 'experience.ts', href: '/experience', icon: 'ts', hint: 'Work experience (git log)' },
  { label: 'certifications.json', href: '/certifications', icon: 'json', hint: 'Certifications' },
  { label: 'achievements.ts', href: '/achievements', icon: 'ts', hint: 'Achievement badges' },
  { label: 'projects.tsx', href: '/projects', icon: 'tsx', hint: 'Projects' },
  { label: 'media.tsx', href: '/media', icon: 'tsx', hint: 'YouTube & Instagram' },
  { label: 'package.json', href: '/social', icon: 'json', hint: 'Links & contact' },
];

export const blogNav = { label: 'blog', href: '/blog' };
