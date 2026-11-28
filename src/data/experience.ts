/** ✏️  Work experience — newest first (order = timeline order). From the résumé. No dates by design. */
export interface Experience {
  company: string;
  role: string;
  /** true = current role (gets the HEAD marker in the timeline) */
  current?: boolean;
  location?: string;
  url?: string;
  summary: string;
  bullets: string[];
  stack: string[];
}

export const experience: Experience[] = [
  {
    company: 'Bell',
    role: 'Senior Software Engineer (ML & Distributed Systems)',
    current: true,
    location: 'Toronto',
    summary: 'Building multi-agent AI platforms, ML systems and high-throughput data pipelines.',
    bullets: [
      "Led an enterprise multi-agent SRE platform on Google ADK for autonomous incident triage across 10 teams; deployed on OpenShift and GCP with full observability, cutting MTTR by 30%+.",
      'Built a RAG knowledge-retrieval system over code-indexed repos with an automated feedback loop, boosting agent accuracy 50% across 200+ production incidents.',
      'Deployed transformer-based and probabilistic time-series forecasting and anomaly-detection models for capacity planning.',
      'Engineered streaming pipelines handling 30K+ msgs/sec with real-time data quality checks, saving $250K annually.',
      'Set up GitLab CI/CD for agents, skills and prompts across OpenShift and GCP, serving 10+ teams.',
      'Authored engineering standards for autonomous agents: spec-driven templates, guardrails and audit logging.',
      'Mentored engineers and partnered with product and analytics on scalable data and ML systems.',
    ],
    stack: ['Google ADK', 'RAG', 'OpenShift', 'GCP', 'GitLab CI/CD', 'Time-series ML'],
  },
  {
    company: 'Infosys',
    role: 'Software Engineer',
    location: 'Pune',
    summary: "Backend engineering for Toyota Motors Europe's inventory platform.",
    bullets: [
      'Built a high-concurrency Java Spring Boot backend with real-time data sync to absorb demand spikes.',
      'Cut query latency and resource use with tuned SQLJ procedures in core microservices.',
    ],
    stack: ['Java', 'Spring Boot', 'SQLJ'],
  },
];
